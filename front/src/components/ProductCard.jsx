import React, { useState } from "react";
import { Button } from "./ui/button";
import ProductDetailsDialog from "./ProductDetailsDialog";

const ProductCard = ({ product, onDelete, onEdit }) => {
  const [open, setOpen] = useState(false);

  // Verifica se o produto tem preço promocional válido
  const temPromocao =
    product.preco_final &&
    Number(product.preco_final) < Number(product.preco);

  return (
    <>
      {/* CARD */}
      <div
        className="flex flex-col w-64 rounded-lg hover:scale-105 transition duration-300 bg-white shadow-lg hover:shadow-2xl cursor-pointer relative"
        onClick={() => setOpen(true)}
      >
        {/* BADGE DE PROMOÇÃO */}
        {temPromocao && (
          <span className="absolute top-3 left-3 bg-red-600 text-white px-3 py-1 text-sm font-bold rounded-full shadow">
            -{Math.round(
              ((product.preco - product.preco_final) / product.preco) * 100
            )}
            % OFF
          </span>
        )}

        <div className="w-full h-40 overflow-hidden rounded-t-md">
          <img
            src={product.img}
            alt={product.nome}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="mt-1 flex flex-col gap-1 p-3">
          <h3 className="text-zinc-800 font-bold text-lg">{product.nome}</h3>

          <p className="text-zinc-500 text-sm">
            {product.descricao.substring(0, 60)}...
          </p>

          {/* PREÇO COM PROMOÇÃO */}
          {temPromocao ? (
            <div className="flex flex-col mt-2 mb-4">
              <span className="text-zinc-500 line-through text-sm">
                R$ {Number(product.preco).toFixed(2)}
              </span>

              <span className="text-green-600 font-bold text-lg">
                R$ {Number(product.preco_final).toFixed(2)}
              </span>
            </div>
          ) : (
            <p className="text-green-600 font-bold text-lg mt-2 mb-4">
              R$ {Number(product.preco).toFixed(2)}
            </p>
          )}
        </div>

        <div className="px-3 pb-3">
          <Button className="w-full rounded-full">Ver detalhes</Button>
        </div>
      </div>

      {/* MODAL */}
      <ProductDetailsDialog
        open={open}
        setOpen={setOpen}
        product={product}
        onDelete={onDelete}
        onEdit={onEdit}
      />
    </>
  );
};

export default ProductCard;
