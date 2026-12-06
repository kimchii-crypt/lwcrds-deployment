import { Head, Link, usePage } from '@inertiajs/react';
import {
    ArrowRight,
    Boxes,
    Building2,
    FileText,
    Package,
    Tags,
    Truck,
    Warehouse,
} from 'lucide-react';

type WelcomeProps = {
    auth: {
        user: { name: string } | null;
    };
};

const features = [
    {
        icon: Truck,
        title: 'Shipment Management',
        description: 'Monitor cargo movement, shipment details, and delivery progress.',
    },
    {
        icon: Building2,
        title: 'Company Records',
        description: 'Organize sender and receiver information in one place.',
    },
    {
        icon: Warehouse,
        title: 'Warehouse Bays',
        description: 'Keep track of warehouse spaces and bay availability.',
    },
    {
        icon: Tags,
        title: 'Cargo Categories',
        description: 'Classify cargo for easier organization and management.',
    },
    {
        icon: FileText,
        title: 'Billing Statements',
        description: 'Keep shipment billing records organized and accessible.',
    },
];

export default function Welcome() {
    const { auth } = usePage<WelcomeProps>().props;

    return (
        <>
            <Head title="Welcome | LWCRDS" />

            <main className="min-h-screen bg-[#F7F7F2] text-[#173B2B]">
                {/* Navigation */}
                <header className="border-b border-[#173B2B]/10">
                    <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
                        <Link href="/" className="flex items-center gap-3">
                            <span className="rounded-xl bg-[#173B2B] p-2.5 text-white">
                                <Package size={24} />
                            </span>
                            <span>
                                <span className="block text-lg font-bold tracking-tight">
                                    LWCRDS
                                </span>
                                <span className="text-xs text-[#173B2B]/60">
                                    Logistics & Warehouse System
                                </span>
                            </span>
                        </Link>

                        <div className="flex items-center gap-3">
                            {auth.user ? (
                                <Link
                                    href={route('dashboard')}
                                    className="rounded-full bg-[#173B2B] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#24533D]"
                                >
                                    Dashboard <ArrowRight className="ml-1 inline" size={16} />
                                </Link>
                            ) : (
                                <>
                                    <Link
                                        href={route('login')}
                                        className="hidden rounded-full px-5 py-2.5 text-sm font-semibold transition hover:bg-[#A8D5B5]/30 sm:inline-block"
                                    >
                                        Log in
                                    </Link>
                                    <Link
                                        href={route('register')}
                                        className="rounded-full bg-[#173B2B] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#24533D]"
                                    >
                                        Get Started
                                    </Link>
                                </>
                            )}
                        </div>
                    </nav>
                </header>

                {/* Hero */}
                <section className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-20 lg:grid-cols-2 lg:px-10 lg:py-28">
                    <div>
                        <span className="mb-6 inline-flex items-center gap-2 rounded-full bg-[#A8D5B5]/40 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em]">
                            <span className="h-2 w-2 rounded-full bg-[#39764F]" />
                            Logistics made organized
                        </span>

                        <h1 className="max-w-2xl text-5xl leading-[1.1] font-bold tracking-tight sm:text-6xl">
                            Manage your cargo.
                            <span className="mt-2 block text-[#6D9B78]">
                                Simplify your operations.
                            </span>
                        </h1>

                        <p className="mt-6 max-w-xl text-base leading-8 text-[#173B2B]/70 sm:text-lg">
                            A centralized logistics and warehouse management system
                            designed to organize shipments, company records, warehouse
                            spaces, and billing information.
                        </p>

                        <div className="mt-9 flex flex-wrap gap-4">
                            <Link
                                href={auth.user ? route('dashboard') : route('register')}
                                className="inline-flex items-center gap-2 rounded-full bg-[#173B2B] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#173B2B]/10 transition hover:-translate-y-0.5 hover:bg-[#24533D]"
                            >
                                {auth.user ? 'Open Dashboard' : 'Get Started'}
                                <ArrowRight size={18} />
                            </Link>

                            {!auth.user && (
                                <Link
                                    href={route('login')}
                                    className="rounded-full border border-[#173B2B]/20 px-7 py-3.5 text-sm font-semibold transition hover:bg-[#A8D5B5]/20"
                                >
                                    Log in
                                </Link>
                            )}
                        </div>
                    </div>

                    {/* Warehouse Illustration */}
                    <div className="relative">
                        <div className="absolute -inset-5 rounded-[2rem] bg-[#A8D5B5]/30 blur-2xl" />
                        <div className="relative overflow-hidden rounded-[2rem] bg-[#173B2B] p-8 text-white shadow-2xl sm:p-12">
                            <div className="flex items-center justify-between">
                                <span className="text-sm font-medium text-white/60">
                                    OPERATIONS OVERVIEW
                                </span>
                                <Boxes className="text-[#A8D5B5]" size={26} />
                            </div>

                            <div className="mt-12 grid grid-cols-2 gap-4">
                                <div className="rounded-2xl bg-white/10 p-5">
                                    <Truck className="mb-5 text-[#A8D5B5]" size={28} />
                                    <p className="text-2xl font-bold">Shipments</p>
                                    <p className="mt-1 text-sm text-white/60">Cargo tracking</p>
                                </div>

                                <div className="rounded-2xl bg-white/10 p-5">
                                    <Warehouse className="mb-5 text-[#A8D5B5]" size={28} />
                                    <p className="text-2xl font-bold">Warehouse</p>
                                    <p className="mt-1 text-sm text-white/60">Bay management</p>
                                </div>

                                <div className="col-span-2 rounded-2xl border border-white/10 bg-[#A8D5B5]/15 p-6">
                                    <div className="flex items-center gap-4">
                                        <div className="rounded-xl bg-[#A8D5B5] p-3 text-[#173B2B]">
                                            <Package size={26} />
                                        </div>
                                        <div>
                                            <p className="font-semibold">One organized workspace</p>
                                            <p className="mt-1 text-sm text-white/60">
                                                Connected logistics records in one system
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-5 text-xs text-white/50">
                                <span>LWCRDS MANAGEMENT SYSTEM</span>
                                <span>ORGANIZE · TRACK · MANAGE</span>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Features */}
                <section className="bg-white px-6 py-20 lg:px-10">
                    <div className="mx-auto max-w-7xl">
                        <div className="max-w-2xl">
                            <span className="text-xs font-bold tracking-[0.2em] text-[#6D9B78] uppercase">
                                What you can manage
                            </span>
                            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                                Everything your operations need.
                            </h2>
                            <p className="mt-4 leading-7 text-[#173B2B]/65">
                                Keep important logistics information organized through
                                connected management modules.
                            </p>
                        </div>

                        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                            {features.map(({ icon: Icon, title, description }) => (
                                <article
                                    key={title}
                                    className="rounded-2xl border border-[#173B2B]/10 bg-[#F7F7F2] p-7 transition hover:-translate-y-1 hover:shadow-lg hover:shadow-[#173B2B]/5"
                                >
                                    <div className="mb-6 inline-flex rounded-xl bg-[#A8D5B5]/40 p-3 text-[#173B2B]">
                                        <Icon size={25} />
                                    </div>
                                    <h3 className="text-lg font-bold">{title}</h3>
                                    <p className="mt-3 text-sm leading-6 text-[#173B2B]/65">
                                        {description}
                                    </p>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Call to Action */}
                <section className="px-6 py-20 lg:px-10">
                    <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 rounded-[2rem] bg-[#173B2B] p-8 text-white sm:p-12 lg:flex-row lg:items-center">
                        <div className="max-w-2xl">
                            <span className="text-xs font-bold tracking-[0.2em] text-[#A8D5B5] uppercase">
                                Get started
                            </span>
                            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
                                Bring your logistics operations together.
                            </h2>
                            <p className="mt-4 leading-7 text-white/65">
                                Access a more organized way to manage your warehouse
                                and cargo records.
                            </p>
                        </div>

                        <Link
                            href={auth.user ? route('dashboard') : route('register')}
                            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#A8D5B5] px-7 py-3.5 text-sm font-bold text-[#173B2B] transition hover:bg-white"
                        >
                            {auth.user ? 'Go to Dashboard' : 'Create Account'}
                            <ArrowRight size={18} />
                        </Link>
                    </div>
                </section>

                {/* Footer */}
                <footer className="border-t border-[#173B2B]/10 px-6 py-7 lg:px-10">
                    <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 text-sm text-[#173B2B]/60 sm:flex-row">
                        <p className="font-semibold text-[#173B2B]">LWCRDS</p>
                        <p>Logistics, Warehouse, Cargo Receiving & Dispatch System</p>
                        <p>© {new Date().getFullYear()} LWCRDS</p>
                    </div>
                </footer>
            </main>
        </>
    );
}
