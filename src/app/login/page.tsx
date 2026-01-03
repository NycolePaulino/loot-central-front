import { LoginForm } from "@/components/auth/LoginForm";
import { LoginShowcase } from "@/components/auth/LoginShowcase";

export default function LoginPage() {
    return (
        <main className="flex min-h-screen w-full">
            <LoginShowcase />
            <LoginForm />         
        </main>
    )
}