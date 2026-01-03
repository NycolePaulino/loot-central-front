"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { LoginData, loginSchema } from "@/schemas/login-schema";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { authService } from "@/services/authService";

export function useLoginForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const {
  register,
  handleSubmit,
  formState: { errors },
} = useForm<LoginData>({
  resolver: zodResolver(loginSchema),
});

  const onSubmit = async (data: LoginData) => {
    try {
      setLoading(true);
      await authService.login(data);
      router.push("/");
    } finally {
      setLoading(false);
    }
  };

  return { register, handleSubmit, errors, onSubmit, loading };
}
