import { useParams, useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import HeaderTitle from "@/components/HeaderTitle";
import { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import api from "@/api/api";

export default function UserDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const avatarFallback = "https://i.pravatar.cc/100?img=12";

  // Usuário autenticado (apenas para verificar se é o próprio)
  const usuarioLogado = JSON.parse(localStorage.getItem("usuario") || "null");

  const [user, setUser] = useState(null);
  const [editMode, setEditMode] = useState(false);

  // 🔥 Carregar usuário da API
  useEffect(() => {
    async function carregar() {
      try {
        const response = await api.get(`/users/${id}`);
        setUser(response.data);
      } catch (err) {
        console.error(err);
        toast.error("Usuário não encontrado");
        navigate("/usuarios");
      }
    }

    carregar();
  }, [id, navigate]);

  if (!user) return null;

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value,
    });
  };

  // 🔥 Salvar alterações no backend
  const salvarAlteracoes = async () => {
    try {
      const response = await api.put(`/users/${user.id}`, user);
      toast.success("Usuário atualizado!");
      setEditMode(false);

      // Atualiza estado com retorno do backend
      setUser(response.data.user);
    } catch (err) {
      console.error(err);
      toast.error("Erro ao atualizar usuário.");
    }
  };

  // 🔥 Excluir usuário (via backend)
  const excluirUsuario = async () => {
    if (!confirm("Tem certeza que deseja excluir este usuário?")) return;

    try {
      await api.delete(`/users/${user.id}`);
      toast.success("Usuário excluído!");
      navigate("/usuarios");
    } catch (err) {
      console.error(err);
      toast.error("Não foi possível excluir o usuário.");
    }
  };

  return (
    <div className="px-12 pt-28 min-h-screen bg-zinc-100">
      <HeaderTitle title="Usuário" miniTitle="Detalhes" />

      <Card className="max-w-xl mx-auto p-6 mt-8 bg-white shadow">
        <div className="flex flex-col items-center">
          <img
            src={user.foto_url || avatarFallback}
            className="w-32 h-32 rounded-full border mb-4"
            alt="Foto"
          />

          {!editMode ? (
            <>
              <h2 className="text-2xl font-bold">{user.nome}</h2>
              <p className="text-zinc-600">{user.email}</p>
              {user.telefone && <p className="text-sm mt-1">{user.telefone}</p>}
              {user.endereco && (
                <p className="text-sm text-zinc-600">{user.endereco}</p>
              )}

              <div className="mt-6 w-full text-sm text-zinc-700 space-y-2">
                <p><strong>ID:</strong> {user.id}</p>
                <p><strong>Criado em:</strong> {user.criado_em}</p>
                <p><strong>Atualizado em:</strong> {user.atualizado_em}</p>
              </div>
            </>
          ) : (
            <>
              <Input
                className="mt-3"
                name="nome"
                value={user.nome}
                onChange={handleChange}
                placeholder="Nome"
              />
              <Input
                type="email"
                className="mt-3"
                name="email"
                value={user.email}
                onChange={handleChange}
                placeholder="Email"
              />
              <Input
                className="mt-3"
                name="telefone"
                value={user.telefone || ""}
                onChange={handleChange}
                placeholder="Telefone"
              />
              <Input
                className="mt-3"
                name="endereco"
                value={user.endereco || ""}
                onChange={handleChange}
                placeholder="Endereço"
              />
              <Input
                className="mt-3"
                name="foto_url"
                value={user.foto_url || ""}
                onChange={handleChange}
                placeholder="URL da Foto"
              />
            </>
          )}

          {/* Botões */}
          <div className="flex gap-4 mt-6">
            {!editMode ? (
              <>
                <Button
                  className="bg-indigo-600 hover:bg-indigo-700"
                  onClick={() => setEditMode(true)}
                >
                  Editar
                </Button>

                {/* Bloqueio de autoexclusão */}
                {usuarioLogado && user.id === usuarioLogado.id ? (
                  <Button disabled className="bg-red-400 cursor-not-allowed">
                      Excluir
                  </Button>
                ) : (
                  <Button
                    className="bg-red-600 hover:bg-red-700"
                    onClick={excluirUsuario}
                  >
                    Excluir
                  </Button>
                )}

                <Button
                  className="bg-zinc-700 hover:bg-zinc-800"
                  onClick={() => navigate("/usuarios")}
                >
                  Voltar
                </Button>
              </>
            ) : (
              <>
                <Button
                  className="bg-green-600 hover:bg-green-700"
                  onClick={salvarAlteracoes}
                >
                  Salvar
                </Button>

                <Button
                  className="bg-zinc-500 hover:bg-zinc-600"
                  onClick={() => setEditMode(false)}
                >
                  Cancelar
                </Button>
              </>
            )}
          </div>
        </div>
      </Card>
    </div>
  );
}
