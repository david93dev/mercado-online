import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";

const ProductDetailsDialog = ({ open, setOpen, product, onDelete, onEdit }) => {
  const [isEditing, setIsEditing] = useState(false);

  // estados do formulário (pré-preenchidos)
  const [nome, setNome] = useState(product.nome);
  const [descricao, setDescricao] = useState(product.descricao);
  const [preco, setPreco] = useState(product.preco);
  const [img, setImg] = useState(product.img);

  const handleSave = () => {
    const updated = {
      ...product,
      nome,
      descricao,
      preco,
      img,
      atualizado_em: new Date().toISOString(),
    };

    onEdit(updated); // envia os dados para Products.jsx
    setIsEditing(false); // volta para modo detalhes
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>
            {!isEditing ? product.nome : "Editar Produto"}
          </DialogTitle>
        </DialogHeader>

        {/* ======================
           MODO DETALHES
        ====================== */}
        {!isEditing && (
          <>
            {/* IMG */}
            <div className="w-full h-48 rounded-lg overflow-hidden mb-4">
              <img
                src={product.img}
                alt={product.nome}
                className="w-full h-full object-cover"
              />
            </div>

            <p className="text-zinc-700 text-sm mb-2">
              <strong>Descrição:</strong> {product.descricao}
            </p>

            <p className="text-green-700 font-bold text-lg">
              Preço: R$ {product.preco}
            </p>

            <p className="text-xs text-zinc-400 mt-4">
              Criado em: {new Date(product.criado_em).toLocaleString()}
            </p>

            <p className="text-xs text-zinc-400 -mt-1 mb-4">
              Atualizado em: {new Date(product.atualizado_em).toLocaleString()}
            </p>

            <div className="flex justify-end gap-4 mt-6">
              <Button
                variant="destructive"
                className="w-32"
                onClick={() => {
                  onDelete(product.id);
                  setOpen(false);
                }}
              >
                Excluir
              </Button>

              <Button className="w-32" onClick={() => setIsEditing(true)}>
                Editar
              </Button>
            </div>
          </>
        )}

        {/* ======================
           MODO EDIÇÃO
        ====================== */}
        {isEditing && (
          <div className="flex flex-col gap-4">

            <div className="flex flex-col gap-1">
              <Label>Nome do produto</Label>
              <Input value={nome} onChange={(e) => setNome(e.target.value)} />
            </div>

            <div className="flex flex-col gap-1">
              <Label>Descrição</Label>
              <Input
                value={descricao}
                onChange={(e) => setDescricao(e.target.value)}
              />
            </div>

            <div className="flex flex-col gap-1">
              <Label>Preço</Label>
              <Input value={preco} onChange={(e) => setPreco(e.target.value)} />
            </div>

            <div className="flex flex-col gap-1">
              <Label>URL da Imagem</Label>
              <Input value={img} onChange={(e) => setImg(e.target.value)} />
            </div>

            <div className="flex justify-end mt-6 gap-4">
              <Button
                variant="secondary"
                className="w-32"
                onClick={() => setIsEditing(false)}
              >
                Voltar
              </Button>

              <Button
                className="w-32 bg-indigo-600 hover:bg-indigo-700"
                onClick={handleSave}
              >
                Salvar
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default ProductDetailsDialog;
