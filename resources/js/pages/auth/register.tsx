
import { Head, useForm } from '@inertiajs/react';
import { LoaderCircle } from 'lucide-react';
import type { FormEvent } from 'react';

import InputError from '@/components/input-error';
import TextLink from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import AuthLayout from '@/layouts/auth-layout';

interface RegisterForm {
    name: string;
    email: string;
    password: string;
    password_confirmation: string;
}

export default function Register() {
    const { data, setData, post, processing, errors, reset } = useForm<RegisterForm>({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
    });

    const submit = (e: FormEvent) => {
        e.preventDefault();
        post(route('register'), {
            onFinish: () => reset('password', 'password_confirmation'),
        });
    };

    return (
        <AuthLayout
            title="Create your account"
            description="Set up your account to manage your logistics operations."
        >
            <Head title="Register" />

            <form onSubmit={submit} className="flex flex-col gap-5">
                {([
                    { name: 'name', label: 'Full name', type: 'text', placeholder: 'Your name', auto: 'name' },
                    { name: 'email', label: 'Email address', type: 'email', placeholder: 'email@example.com', auto: 'email' },
                    { name: 'password', label: 'Password', type: 'password', placeholder: 'Password', auto: 'new-password' },
                    { name: 'password_confirmation', label: 'Confirm password', type: 'password', placeholder: 'Confirm password', auto: 'new-password' },
                ] as const).map((field) => (
                    <div key={field.name} className="grid gap-2">
                        <Label htmlFor={field.name}>{field.label}</Label>
                        <Input
                            id={field.name}
                            type={field.type}
                            placeholder={field.placeholder}
                            autoComplete={field.auto}
                            required
                            disabled={processing}
                            value={data[field.name]}
                            onChange={(e) => setData(field.name, e.target.value)}
                        />
                        <InputError message={errors[field.name]} />
                    </div>
                ))}

                <Button
                    type="submit"
                    className="mt-2 w-full bg-[#173B2B] hover:bg-[#24533D]"
                    disabled={processing}
                >
                    {processing && <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />}
                    Create account
                </Button>

                <p className="text-center text-sm text-muted-foreground">
                    Already have an account?{' '}
                    <TextLink href={route('login')}>Log in</TextLink>
                </p>
            </form>
        </AuthLayout>
    );
}
