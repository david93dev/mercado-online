import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function UserModalCreate({ onSubmit }) {
  const [form, setForm] = useState({
    nome: "",
    email: "",
    senha: "",
    telefone: "",
    endereco: "",
    foto_url: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.nome || !form.email || !form.senha) {
      return alert("Nome, email e senha são obrigatórios!");
    }

    const novoUsuario = {
      id: Date.now(),
      nome: form.nome,
      email: form.email,
      senha: form.senha,
      telefone: form.telefone || null,
      endereco: form.endereco || null,
      foto_url: form.foto_url || "https://i.pravatar.cc/100",
      criado_em: new Date().toISOString().slice(0, 16).replace("T", " "),
      atualizado_em: new Date().toISOString().slice(0, 16).replace("T", " "),
    };

    onSubmit(novoUsuario);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 mt-4">

      <div>
        <label className="text-sm">Nome *</label>
        <Input
          name="nome"
          value={form.nome}
          onChange={handleChange}
          placeholder="Nome do usuário"
        />
      </div>

      <div>
        <label className="text-sm">Email *</label>
        <Input
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          placeholder="email@exemplo.com"
        />
      </div>

      <div>
        <label className="text-sm">Senha *</label>
        <Input
          name="senha"
          type="password"
          value={form.senha}
          onChange={handleChange}
          placeholder="Digite uma senha"
        />
      </div>

      <div>
        <label className="text-sm">Telefone (opcional)</label>
        <Input
          name="telefone"
          value={form.telefone}
          onChange={handleChange}
          placeholder="(99) 99999-9999"
        />
      </div>

      <div>
        <label className="text-sm">Endereço (opcional)</label>
        <Input
          name="endereco"
          value={form.endereco}
          onChange={handleChange}
          placeholder="Rua, número, bairro"
        />
      </div>

      <div>
        <label className="text-sm">URL da Foto (opcional)</label>
        <Input
          name="foto_url"
          value={form.foto_url}
          onChange={handleChange}
          placeholder="https://..."
        />
      </div>

      <Button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700">
        Criar Usuário
      </Button>
    </form>
  );
}
