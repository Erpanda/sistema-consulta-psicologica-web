import AppLinks from '../components/navegation/AppNavbar';
import GuestLinks from '../components/navegation/PublicNavbar';

import Button from '../components/ui/Button';

type Props = {
    isAuthenticated: boolean;
}

function Navbar({ isAuthenticated }: Props) {
    return (
        <nav className='px-8 md:px-24 py-4'>
            <div className='max-w-7xl mx-auto w-full flex gap-6 items-center justify-between'>
                <h2 className="font-bold text-2xl text-gray-50">PSYNEX</h2>

                {isAuthenticated ? (
                    <>
                    <AppLinks />
                    </>
                ) : (
                    <>
                    <GuestLinks />
                    </>
                )}

                {isAuthenticated ? (
                    <>
                    <Button type="button">
                        Usuario
                    </Button>
                    </>
                ) : (
                    <>
                    <div className='flex gap-3'>
                        <Button type="button">
                            Iniciar Sesión
                        </Button>
                        <Button type="button">
                            Registrate
                        </Button>
                    </div>
                    </>
                )}
            </div>
        </nav>
    );
}

export default Navbar;