"use client";

import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { logout } from "@/services/auth.services";
import "@/componentes/Logout/Logout.css"


export default function BotaoSair() {
  const router = useRouter();

  async function handleLogout() {
    try {
      await logout();
      toast.success("Você saiu.");
      router.push("/login");
      router.refresh(); // refaz o Header no servidor, que agora não vê o cookie
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Erro ao sair.");
    }
  }

  return (
    <button type="button" onClick={handleLogout}>
      Sair
    </button>
  );
}