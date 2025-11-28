import { useState, useCallback, useMemo, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import HeaderTitle from "@/components/HeaderTitle";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { toast } from "sonner";

import UserModalCreate from "@/components/UserModalCreate";
import { getUsers, createUser } from "@/services/userService";

export default function Users() {
  const navigate = useNavigate();

  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const avatarFallback = "https://i.pravatar.cc/100?img=12";
  const [loading, setLoading] = useState(true);

  // 🔄 Carregar usuários do BACKEND
  useEffect(() => {
    async function carregar() {
      try {
        const dados = await getUsers();

        const normalizados = dados.map((u) => ({
          id: u.id,
          nome: u.nome,
          email: u.email,
          telefone: u.telefone,
          endereco: u.endereco,
          foto_url: u.foto_url,
          criado_em: u.criado_em,
        }));

        setUsers(normalizados);
      } catch (error) {
        console.error(error);
        toast.error("Erro ao carregar usuários do servidor.");
      } finally {
        setLoading(false);
      }
    }

    carregar();
  }, []);

  // ➕ Criar usuário no backend
  const handleAddUser = useCallback(async (novoUsuario) => {
    try {
      const criado = await createUser(novoUsuario);

      setUsers((prev) => [criado, ...prev]);

      toast.success("Usuário criado com sucesso!");
    } catch (error) {
      console.error(error);
      toast.error("Erro ao criar usuário.");
    }
  }, []);

  // 🔍 Filtragem
  const filtered = useMemo(() => {
    const text = search.toLowerCase();
    return users.filter((u) => u.nome.toLowerCase().includes(text));
  }, [users, search]);

  // LOADING
  if (loading) {
    return (
      <div className="w-full h-screen flex justify-center items-center">
        <p>Carregando usuários...</p>
      </div>
    );
  }

  return (
    <div className="w-full px-6 lg:px-12 min-h-screen bg-zinc-100 flex flex-col items-center">
      
      {/* Cabeçalho + Botão */}
      <div className="w-full flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
        <HeaderTitle title="Usuários" miniTitle="Gerenciamento" />

        <Dialog>
          <DialogTrigger asChild>
            <Button className="bg-indigo-600 hover:bg-indigo-700 rounded-full px-6 py-6 flex items-center gap-2 text-lg">
              <Plus className="text-white" /> Novo Usuário
            </Button>
          </DialogTrigger>

          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>Criar novo usuário</DialogTitle>
            </DialogHeader>

            <UserModalCreate onSubmit={handleAddUser} />
          </DialogContent>
        </Dialog>
      </div>

      {/* Campo de pesquisa */}
      <div className="w-full mt-8">
        <Input
          placeholder="Pesquisar usuário..."
          className="py-5"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Lista de usuários */}
      <div className="w-full max-w-8xl flex flex-wrap gap-4 mt-6">
        {filtered.map((u) => (
          <Card
            key={u.id}
            className="flex justify-between min-w-94 items-start p-4 overflow-hidden bg-white cursor-pointer hover:bg-zinc-50 transition rounded-xl"
            onClick={() => navigate(`/usuarios/${u.id}`)}
          >
            <div className="flex items-center gap-4">
              <img
                src={u.foto_url || avatarFallback}
                className="w-14 h-14 rounded-full border shadow-sm object-cover"
                alt={u.nome}
              />

              <div>
                <h3 className="font-semibold text-lg">{u.nome}</h3>
                <p className="text-sm text-zinc-600">{u.email}</p>

                {u.telefone && (
                  <p className="text-xs text-zinc-500">{u.telefone}</p>
                )}

                {u.endereco && (
                  <p className="text-xs text-zinc-500">{u.endereco}</p>
                )}
              </div>
            </div>

            <span className="text-xs text-zinc-500 whitespace-nowrap">
              Criado em: {u.criado_em}
            </span>
          </Card>
        ))}

        {filtered.length === 0 && (
          <p className="text-center text-zinc-500 py-10">
            Nenhum usuário encontrado.
          </p>
        )}
      </div>
    </div>
  );
}
