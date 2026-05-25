interface LinkItem {
    name: string;
    href: string;
}

function GuestLinks() {
    const links: LinkItem[] = [
        { name: 'Inicio', href: '#startSection' },
        { name: 'Servicios', href: '#servicesSection' },
        { name: 'Nosotros', href: '#usSection' },
        { name: 'Blog', href: '#blogSection' },
        { name: 'Contacto', href: '#contactSection' },
    ];

    return (
        <div className='flex'>
            <ul className='flex gap-14 font-bold  text-gray-50'>
                {links.map((link) => (
                <li key={link.href}>
                    <a
                    className="transition-all duration-300 hover:text-blue-400 hover:scale-105"
                    href={link.href}
                    >
                    {link.name}
                    </a>
                </li>
                ))}
            </ul>
        </div>
    );
}

export default GuestLinks;