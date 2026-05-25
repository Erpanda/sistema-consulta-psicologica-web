-- ===================================
-- ROLES DEL SISTEMA
-- ===================================

create type rol_admin as enum ('psicologo', 'secretaria');
create type canal_notif as enum ('email', 'whatsapp', 'ambos');
create type estado_bloque as enum ('disponible', 'reservado');
create type estado_cita as enum ('solicitada', 'programada', 'rechazada', 'realizada', 'omitida', 'necesaria');
create type estado_reprogramacion as enum ('pendiente', 'aprobada', 'rechazada');


-- ===================================
-- USUARIOS ADMINISTRATIVOS
-- (psicologo y secretarias)
-- ===================================

create table admin_profiles (
  id uuid references auth.users on delete cascade primary key,
  nombre text not null,
  rol rol_admin not null,
  created_at timestamp with time zone default timezone('utc', now())
);


-- ===================================
-- PACIENTES CON CUENTA WEB
-- ===================================

create table profiles (
  id uuid references auth.users on delete cascade primary key,
  nombre text not null,
  dni text not null unique,
  telefono text,
  whatsapp text,
  canal_notificacion canal_notif default 'email',
  created_at timestamp with time zone default timezone('utc', now())
);


-- ===================================
-- PACIENTES SIN CUENTA
-- (registrados por secretaria o psicologo)
-- ===================================

create table pacientes_externos (
  id uuid default gen_random_uuid() primary key,
  nombre text not null,
  dni text not null unique,
  telefono text,
  whatsapp text,
  email text,
  canal_notificacion canal_notif default 'email',
  registrado_por uuid references admin_profiles(id) on delete set null,
  created_at timestamp with time zone default timezone('utc', now())
);


-- ===================================
-- BLOQUES HORARIOS
-- ===================================

create table availability_blocks (
  id uuid default gen_random_uuid() primary key,
  fecha date not null,
  hora_inicio time not null,
  hora_fin time not null,
  estado estado_bloque default 'disponible',
  creado_por uuid references admin_profiles(id) on delete set null,
  created_at timestamp with time zone default timezone('utc', now())
);


-- ===================================
-- CITAS
-- (tanto de pacientes con cuenta como sin cuenta)
-- ===================================

create table appointments (
  id uuid default gen_random_uuid() primary key,
  paciente_id uuid references profiles(id) on delete cascade,
  paciente_externo_id uuid references pacientes_externos(id) on delete cascade,
  bloque_id uuid references availability_blocks(id) on delete set null,
  estado estado_cita default 'solicitada',
  razon_rechazo text,
  cambio_solicitado boolean default false,
  registrado_por uuid references admin_profiles(id) on delete set null,
  actualizado_por uuid references admin_profiles(id) on delete set null,
  created_at timestamp with time zone default timezone('utc', now()),
  constraint paciente_unico check (
    (paciente_id is not null and paciente_externo_id is null) or
    (paciente_id is null and paciente_externo_id is not null)
  )
);


-- ===================================
-- SOLICITUDES DE REPROGRAMACION
-- ===================================

create table reschedule_requests (
  id uuid default gen_random_uuid() primary key,
  appointment_id uuid references appointments(id) on delete cascade not null,
  bloque_nuevo_id uuid references availability_blocks(id) on delete set null,
  estado estado_reprogramacion default 'pendiente',
  solicitado_por uuid references admin_profiles(id) on delete set null,
  created_at timestamp with time zone default timezone('utc', now())
);


-- ===================================
-- NOTIFICACIONES INTERNAS
-- ===================================

create table notifications (
  id uuid default gen_random_uuid() primary key,
  paciente_id uuid references profiles(id) on delete cascade,
  tipo text not null,
  mensaje text not null,
  leida boolean default false,
  created_at timestamp with time zone default timezone('utc', now())
);



-- ===================================
-- ROW LEVEL SECURITY
-- ===================================

-- Activar RLS en todas las tablas
alter table profiles enable row level security;
alter table pacientes_externos enable row level security;
alter table availability_blocks enable row level security;
alter table appointments enable row level security;
alter table reschedule_requests enable row level security;
alter table notifications enable row level security;
alter table admin_profiles enable row level security;


-- ===================================
-- POLÍTICAS: profiles
-- ===================================

-- El paciente solo ve y edita su propio perfil
create policy "paciente ve su perfil"
  on profiles for select
  using (auth.uid() = id);

create policy "paciente edita su perfil"
  on profiles for update
  using (auth.uid() = id);

create policy "paciente crea su perfil"
  on profiles for insert
  with check (auth.uid() = id);


-- ===================================
-- POLÍTICAS: admin_profiles
-- ===================================

-- Solo los admins ven perfiles administrativos
create policy "admin ve perfiles admin"
  on admin_profiles for select
  using (
    exists (
      select 1 from admin_profiles ap
      where ap.id = auth.uid()
    )
  );


-- ===================================
-- POLÍTICAS: pacientes_externos
-- ===================================

-- Solo admins pueden ver, crear y editar pacientes externos
create policy "admin ve pacientes externos"
  on pacientes_externos for select
  using (
    exists (
      select 1 from admin_profiles ap
      where ap.id = auth.uid()
    )
  );

create policy "admin crea pacientes externos"
  on pacientes_externos for insert
  with check (
    exists (
      select 1 from admin_profiles ap
      where ap.id = auth.uid()
    )
  );

create policy "admin edita pacientes externos"
  on pacientes_externos for update
  using (
    exists (
      select 1 from admin_profiles ap
      where ap.id = auth.uid()
    )
  );


-- ===================================
-- POLÍTICAS: availability_blocks
-- ===================================

-- Cualquier usuario autenticado ve los bloques disponibles
create policy "usuarios ven bloques disponibles"
  on availability_blocks for select
  using (auth.role() = 'authenticated');

-- Solo admins crean, editan y eliminan bloques
create policy "admin crea bloques"
  on availability_blocks for insert
  with check (
    exists (
      select 1 from admin_profiles ap
      where ap.id = auth.uid()
    )
  );

create policy "admin edita bloques"
  on availability_blocks for update
  using (
    exists (
      select 1 from admin_profiles ap
      where ap.id = auth.uid()
    )
  );

create policy "admin elimina bloques"
  on availability_blocks for delete
  using (
    exists (
      select 1 from admin_profiles ap
      where ap.id = auth.uid()
    )
  );


-- ===================================
-- POLÍTICAS: appointments
-- ===================================

-- El paciente solo ve sus propias citas
create policy "paciente ve sus citas"
  on appointments for select
  using (auth.uid() = paciente_id);

-- El paciente puede crear citas
create policy "paciente crea citas"
  on appointments for insert
  with check (auth.uid() = paciente_id);

-- El paciente puede eliminar citas en estado solicitada o rechazada
create policy "paciente elimina citas permitidas"
  on appointments for delete
  using (
    auth.uid() = paciente_id and
    estado in ('solicitada', 'rechazada')
  );

-- Los admins ven todas las citas
create policy "admin ve todas las citas"
  on appointments for select
  using (
    exists (
      select 1 from admin_profiles ap
      where ap.id = auth.uid()
    )
  );

-- Los admins pueden modificar cualquier cita
create policy "admin modifica citas"
  on appointments for update
  using (
    exists (
      select 1 from admin_profiles ap
      where ap.id = auth.uid()
    )
  );

-- Los admins pueden crear citas para pacientes externos
create policy "admin crea citas externas"
  on appointments for insert
  with check (
    exists (
      select 1 from admin_profiles ap
      where ap.id = auth.uid()
    )
  );


-- ===================================
-- POLÍTICAS: reschedule_requests
-- ===================================

-- El paciente ve sus propias solicitudes de reprogramacion
create policy "paciente ve sus reprogramaciones"
  on reschedule_requests for select
  using (
    exists (
      select 1 from appointments a
      where a.id = reschedule_requests.appointment_id
      and a.paciente_id = auth.uid()
    )
  );

-- El paciente puede crear solicitudes de reprogramacion
create policy "paciente crea reprogramacion"
  on reschedule_requests for insert
  with check (
    exists (
      select 1 from appointments a
      where a.id = reschedule_requests.appointment_id
      and a.paciente_id = auth.uid()
    )
  );

-- Los admins ven y gestionan todas las reprogramaciones
create policy "admin gestiona reprogramaciones"
  on reschedule_requests for all
  using (
    exists (
      select 1 from admin_profiles ap
      where ap.id = auth.uid()
    )
  );


-- ===================================
-- POLÍTICAS: notifications
-- ===================================

-- El paciente solo ve sus propias notificaciones
create policy "paciente ve sus notificaciones"
  on notifications for select
  using (auth.uid() = paciente_id);

-- El paciente puede marcar sus notificaciones como leídas
create policy "paciente actualiza notificaciones"
  on notifications for update
  using (auth.uid() = paciente_id);

-- Solo admins pueden crear notificaciones
create policy "admin crea notificaciones"
  on notifications for insert
  with check (
    exists (
      select 1 from admin_profiles ap
      where ap.id = auth.uid()
    )
  );