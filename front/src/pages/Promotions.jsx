import { useState, useEffect } from "react";
import HeaderTitle from "@/components/HeaderTitle";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { toast } from "sonner";

// Services
import { getProducts } from "@/services/productService";
import {
  applyPromotion,
  removePromotion,
} from "@/services/promotionService";

// 🧠 Máscara para percentual
const aplicarMascaraPercentual = (valor) => {
  const somenteNumeros = valor.replace(/\D/g, "");

  if (Number(somenteNumeros) > 70) return "70%";
  if (somenteNumeros === "") return "";

  return somenteNumeros + "%";
};

const Promotions = () => {
  const [produtos, setProdutos] = useState([]);
  const [produtoSelecionado, setProdutoSelecionado] = useState(null);
  const [valorDesconto, setValorDesconto] = useState("");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  // 🔄 CARREGAR PRODUTOS DO BACKEND
  useEffect(() => {
    async function carregar() {
      try {
        const dados = await getProducts();

        const normalizados = dados.map((p) => ({
          id: p.id,
          nome: p.nome,
          preco: p.preco,
          descricao: p.descricao,
          img: p.img,
          preco_final: p.preco_final,
          promocao: p.promocao
            ? {
                id: p.promocao.id,
                valor: Number(p.promocao.desconto_percentual),
                precoFinal: Number(p.preco_final),
              }
            : null,
        }));

        setProdutos(normalizados);
      } catch (error) {
        console.error(error);
        toast.error("Erro ao carregar produtos do servidor.");
      } finally {
        setLoading(false);
      }
    }

    carregar();
  }, []);

  // 🔍 FILTRAR PRODUTOS
  const produtosFiltrados = produtos.filter((p) =>
    p.nome.toLowerCase().includes(search.toLowerCase())
  );

  // ➕ Selecionar produto
  const handleSelectProduct = (produto) => {
    setProdutoSelecionado(produto);

    if (produto.promocao) {
      setValorDesconto(produto.promocao.valor + "%");
    } else {
      setValorDesconto("");
    }
  };

  // 🧮 Calcular preço final
  const calcularPrecoFinal = () => {
    if (!produtoSelecionado || !valorDesconto) return null;

    const preco = Number(produtoSelecionado.preco);
    const numero = Number(valorDesconto.replace("%", ""));

    return (preco - preco * (numero / 100)).toFixed(2);
  };

  // 💾 Aplicar promoção (BACKEND)
  const aplicarPromocao = async () => {
    const descontoNumero = Number(valorDesconto.replace("%", ""));

    if (descontoNumero <= 0)
      return toast.warning("O desconto deve ser maior que zero.");

    if (descontoNumero > 70)
      return toast.warning("O desconto não pode ser maior que 70%.");

    try {
      const response = await applyPromotion(
        produtoSelecionado.id,
        descontoNumero
      );

      const precoFinal = calcularPrecoFinal();

      // Atualiza na lista
      setProdutos(
        produtos.map((p) =>
          p.id === produtoSelecionado.id
            ? {
                ...p,
                promocao: {
                  id: response.id,
                  valor: descontoNumero,
                  precoFinal: Number(response.preco_final)
                },
              }
            : p
        )
      );

      toast.success("Promoção aplicada!");
      setProdutoSelecionado(null);
      setValorDesconto("");
    } catch (error) {
      console.error(error);
      toast.error("Erro ao aplicar promoção.");
    }
  };

  // ❌ Remover promoção (BACKEND)
  const removerPromocao = async (idPromocao, idProduto) => {
    try {
      await removePromotion(idPromocao);

      setProdutos(
        produtos.map((p) =>
          p.id === idProduto ? { ...p, promocao: null } : p
        )
      );

      if (produtoSelecionado?.id === idProduto) {
        setProdutoSelecionado(null);
        setValorDesconto("");
      }

      toast.success("Promoção removida!");
    } catch (error) {
      console.error(error);
      toast.error("Erro ao remover promoção.");
    }
  };

  // LOADING
  if (loading) {
    return (
      <div className="flex justify-center items-center w-full h-screen">
        <p>Carregando promoções...</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center px-12 bg-zinc-100 w-full min-h-screen">
      <HeaderTitle title="Promoções" miniTitle="Gerenciar descontos" />

      <div className="flex flex-col justify-center lg:flex-row gap-8 w-full mt-12">
        {/* FORMULÁRIO DE PROMOÇÃO */}
        <Card className="p-6 h-[500px] max-w-2xl flex-1">
          <h2 className="text-xl font-semibold">Aplicar Promoção</h2>
          <p className="text-zinc-600 text-sm leading-relaxed mb-4">
            Cada produto pode ter apenas uma promoção ativa.  
            O desconto deve ser percentual entre 1% e 70%.
          </p>

          {!produtoSelecionado ? (
            <p className="text-zinc-600">
              Selecione um produto na lista ao lado.
            </p>
          ) : (
            <div className="flex flex-col gap-4">
              <h3 className="font-bold text-lg">{produtoSelecionado.nome}</h3>

              <p className="text-sm text-zinc-600">
                Preço original: R$ {produtoSelecionado.preco}
              </p>

              {produtoSelecionado.promocao && (
                <p className="text-red-500 text-sm">
                  Este produto já possui uma promoção ativa.
                </p>
              )}

              {/* DESCONTO */}
              <div className="flex flex-col gap-1">
                <Label>Desconto (%)</Label>

                <Input
                  placeholder="Ex: 10%"
                  value={valorDesconto}
                  onChange={(e) =>
                    setValorDesconto(aplicarMascaraPercentual(e.target.value))
                  }
                  disabled={!!produtoSelecionado.promocao}
                />
              </div>

              {/* Preço final */}
              {valorDesconto && calcularPrecoFinal() && (
                <p className="text-green-700 font-bold text-lg">
                  Novo preço: R$ {calcularPrecoFinal()}
                </p>
              )}

              <Button
                className="bg-indigo-600 hover:bg-indigo-700"
                onClick={aplicarPromocao}
                disabled={!!produtoSelecionado.promocao}
              >
                {produtoSelecionado.promocao
                  ? "Promoção já aplicada"
                  : "Aplicar promoção"}
              </Button>
            </div>
          )}
        </Card>

        {/* LISTA DE PRODUTOS */}
        <Card className="p-6 flex-2 max-w-5xl">
          <h2 className="text-xl font-semibold mb-4">Produtos</h2>

          {/* Pesquisar */}
          <Input
            placeholder="Pesquisar produto..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="py-5 mb-4"
          />

          <div className="flex flex-col gap-4 max-h-[500px] overflow-auto">
            {produtosFiltrados.map((p) => (
              <div
                key={p.id}
                className="flex justify-between items-center bg-white p-3 shadow rounded-lg cursor-pointer hover:bg-zinc-100"
                onClick={() => handleSelectProduct(p)}
              >
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold">{p.nome}</h3>

                    {p.promocao && (
                      <span className="text-xs font-bold bg-green-600 text-white px-2 py-1 rounded-full">
                        -{p.promocao.valor}% OFF
                      </span>
                    )}
                  </div>

                  <p className="text-sm text-zinc-600">
                    Preço: R$ {p.preco}
                  </p>

                  {p.promocao && (
                    <p className="text-green-700 text-sm">
                      Novo preço:{" "}
                      <strong>R$ {p.promocao.precoFinal}</strong>
                    </p>
                  )}
                </div>

                {p.promocao && (
                  <Button
                    variant="destructive"
                    onClick={(e) => {
                      e.stopPropagation();
                      removerPromocao(p.promocao.id, p.id);
                    }}
                  >
                    Remover
                  </Button>
                )}
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Promotions;
