import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function FormCreateProduct({ onSubmit }) {
  const [nome, setNome] = useState("");
  const [descricao, setDescricao] = useState("");
  const [preco, setPreco] = useState("");
  const [img, setImg] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!nome || !descricao || !preco || !img) {
      alert("Preencha todos os campos!");
      return;
    }

    const novoProduto = {
      id: Math.floor(Math.random() * 1000000),
      nome,
      descricao,
      preco: parseFloat(preco),
      img,
      criado_em: new Date().toISOString(),
      atualizado_em: new Date().toISOString(),
    };

    onSubmit(novoProduto);

    // limpar campos
    setNome("");
    setDescricao("");
    setPreco("");
    setImg("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 mt-4">

      <div className="flex flex-col gap-1">
        <Label>Nome do produto</Label>
        <Input
          placeholder="Ex: Café Torrado"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
        />
      </div>

      <div className="flex flex-col gap-1">
        <Label>Descrição</Label>
        <Input
          placeholder="Descrição do produto"
          value={descricao}
          onChange={(e) => setDescricao(e.target.value)}
        />
      </div>

      <div className="flex flex-col gap-1">
        <Label>Preço</Label>
        <Input
          placeholder="R$ 19,90"
          value={preco}
          onChange={(e) => setPreco(e.target.value)}
        />
      </div>

      <div className="flex flex-col gap-1">
        <Label>URL da Imagem</Label>
        <Input
          placeholder="https://..."
          value={img}
          onChange={(e) => setImg(e.target.value)}
        />
      </div>

      <button
        type="submit"
        className="w-full rounded-full mt-4 bg-indigo-600 hover:bg-indigo-700 text-white py-3"
      >
        Salvar Produto
      </button>
    </form>
  );
}
