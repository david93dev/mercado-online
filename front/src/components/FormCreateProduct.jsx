import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function FormCreateProduct({ onSubmit }) {
  const [nome, setNome] = useState("");
  const [descricao, setDescricao] = useState("");
  const [preco, setPreco] = useState("");
  const [img, setImg] = useState("");

  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};

    if (!nome.trim()) newErrors.nome = "O nome é obrigatório.";
    if (!descricao.trim()) newErrors.descricao = "A descrição é obrigatória.";

    if (!preco.trim()) {
      newErrors.preco = "O preço é obrigatório.";
    } else if (isNaN(preco)) {
      newErrors.preco = "O preço deve ser um número.";
    } else if (parseFloat(preco) <= 0) {
      newErrors.preco = "O preço deve ser maior que zero.";
    }

    if (!img.trim()) {
      newErrors.img = "A URL da imagem é obrigatória.";
    } else if (!img.startsWith("http")) {
      newErrors.img = "A URL da imagem deve ser válida.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0; // se não tem erros → válido
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) return;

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

    setNome("");
    setDescricao("");
    setPreco("");
    setImg("");
    setErrors({});
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 mt-4">

      {/* Nome */}
      <div className="flex flex-col gap-1">
        <Label>Nome do produto</Label>
        <Input
          placeholder="Ex: Café Torrado"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          className={errors.nome && "border-red-500"}
        />
        {errors.nome && <p className="text-red-500 text-sm">{errors.nome}</p>}
      </div>

      {/* Descrição */}
      <div className="flex flex-col gap-1">
        <Label>Descrição</Label>
        <Input
          placeholder="Descrição do produto"
          value={descricao}
          onChange={(e) => setDescricao(e.target.value)}
          className={errors.descricao && "border-red-500"}
        />
        {errors.descricao && (
          <p className="text-red-500 text-sm">{errors.descricao}</p>
        )}
      </div>

      {/* Preço */}
      <div className="flex flex-col gap-1">
        <Label>Preço</Label>
        <Input
          placeholder="19.90"
          value={preco}
          onChange={(e) => setPreco(e.target.value)}
          className={errors.preco && "border-red-500"}
        />
        {errors.preco && (
          <p className="text-red-500 text-sm">{errors.preco}</p>
        )}
      </div>

      {/* Imagem */}
      <div className="flex flex-col gap-1">
        <Label>URL da Imagem</Label>
        <Input
          placeholder="https://..."
          value={img}
          onChange={(e) => setImg(e.target.value)}
          className={errors.img && "border-red-500"}
        />
        {errors.img && <p className="text-red-500 text-sm">{errors.img}</p>}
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
