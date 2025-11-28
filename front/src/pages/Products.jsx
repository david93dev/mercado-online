import { useState, useEffect } from "react";
import HeaderTitle from "@/components/HeaderTitle";
import ProductCard from "@/components/ProductCard";
import { Input } from "@/components/ui/input";
import { Plus, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import FormCreateProduct from "@/components/FormCreateProduct";
import {
  getProducts,
  createProduct,
  deleteProduct as deleteProductAPI,
  updateProduct as updateProductAPI,
} from "@/services/productService";
import { toast } from "sonner";

const Products = () => {
  const [search, setSearch] = useState("");
  const [produtos, setProdutos] = useState([]);
  const [loading, setLoading] = useState(true);

  // 🔄 CARREGAR PRODUTOS DA API
  useEffect(() => {
    async function carregarProdutos() {
      try {
        const dados = await getProducts();

        // Normalizar produtos (caso venham com promoção)
        const normalizados = dados.map((prod) => ({
          id: prod.id,
          nome: prod.nome,
          descricao: prod.descricao,
          img: prod.img,
          preco: prod.preco,
          preco_final: prod.preco_final,
          promocao: prod.promocao ?? null,
        }));

        setProdutos(normalizados);
      } catch (error) {
        console.error("Erro ao carregar produtos:", error);
        toast.error("Erro ao carregar produtos do servidor.");
      } finally {
        setLoading(false);
      }
    }

    carregarProdutos();
  }, []);

  // ➕ ADICIONAR PRODUTO
  const handleAddProduct = async (novoProduto) => {
    try {
      const produtoCriado = await createProduct(novoProduto);
      setProdutos([produtoCriado, ...produtos]);
      toast.success("Produto criado com sucesso!");
    } catch (error) {
      console.error("Erro ao criar produto:", error);
      toast.error("Erro ao criar produto.");
    }
  };

  // 🧹 FILTRAR PRODUTOS
  const filteredProducts = produtos.filter((product) =>
    product.nome.toLowerCase().includes(search.toLowerCase())
  );

  // 🗑 REMOVER PRODUTO
  const handleDeleteProduct = async (id) => {
    try {
      await deleteProductAPI(id);
      setProdutos(produtos.filter((p) => p.id !== id));
      toast.success("Produto removido!");
    } catch (error) {
      console.error("Erro ao excluir produto:", error);
      toast.error("Erro ao excluir produto.");
    }
  };

  // ✏ EDITAR PRODUTO
  const handleEditProduct = async (updatedProduct) => {
    try {
      const produtoAtualizado = await updateProductAPI(
        updatedProduct.id,
        updatedProduct
      );

      setProdutos(
        produtos.map((p) =>
          p.id === updatedProduct.id ? produtoAtualizado : p
        )
      );

      toast.success("Produto atualizado com sucesso!");
    } catch (error) {
      console.error("Erro ao atualizar produto:", error);
      toast.error("Erro ao atualizar produto.");
    }
  };

  // ⏳ LOADING
  if (loading) {
    return (
      <div className="flex justify-center items-center w-full h-screen">
        <p className="text-lg text-zinc-600">Carregando produtos...</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center bg-zinc-100 w-full min-h-screen">
      <div className="flex justify-between items-center w-full px-18">
        <HeaderTitle title="Lista de Nossos Produtos" miniTitle="Produtos" />

        <div className="flex justify-center items-center gap-12">
          {/* SEARCH */}
          <div className="relative w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-zinc-500" />
            <Input
              className="pl-10 py-6"
              placeholder="Pesquisar..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {/* ADICIONAR PRODUTO */}
          <Dialog>
            <DialogTrigger asChild>
              <Button className="bg-linear-to-r from-indigo-500 rounded-3xl py-6 to-indigo-700 hover:scale-105 transition-all duration-300 ease-in-out text-lg">
                <Plus className="text-white text-lg mr-2" /> Adicionar Produto
              </Button>
            </DialogTrigger>

            <DialogContent className="max-w-lg">
              <DialogHeader>
                <DialogTitle>Adicionar Novo Produto</DialogTitle>
              </DialogHeader>

              <FormCreateProduct onSubmit={handleAddProduct} />
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* LISTA DE PRODUTOS */}
      <div className="w-full flex flex-wrap justify-center my-8 gap-8">
        {filteredProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onDelete={handleDeleteProduct}
            onEdit={handleEditProduct}
          />
        ))}
      </div>
    </div>
  );
};

export default Products;
