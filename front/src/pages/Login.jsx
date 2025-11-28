import { useState } from "react";
import { Mail, Lock, Eye, EyeOff, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import banner from "@/assets/img/banner.png";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import { loginAPI } from "@/services/authService";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const [emailErro, setEmailErro] = useState("");
  const [senhaErro, setSenhaErro] = useState("");

  // 🔍 Validação
  const validarLogin = () => {
    let valido = true;
    setEmailErro("");
    setSenhaErro("");

    if (!email.trim()) {
      setEmailErro("Digite seu email.");
      valido = false;
    } else {
      const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!regexEmail.test(email)) {
        setEmailErro("Email inválido.");
        valido = false;
      }
    }

    if (!password.trim()) {
      setSenhaErro("Digite sua senha.");
      valido = false;
    } else if (password.length < 4) {
      setSenhaErro("A senha deve ter no mínimo 4 caracteres.");
      valido = false;
    }

    return valido;
  };

  // 🔐 LOGIN FINAL
const handleSubmit = async (e) => {
  e.preventDefault();
  if (!validarLogin()) return;

  setLoading(true);

  try {
    const resposta = await loginAPI(email, password);

    // 🔒 valida resposta
    if (!resposta?.token || !resposta?.user) {
      throw new Error("Resposta inválida do servidor");
    }

    // 💾 salvar usuário e token CORRETAMENTE
    localStorage.setItem("usuario", JSON.stringify(resposta.user));
    localStorage.setItem("token", resposta.token);

    toast.success(`Bem-vindo, ${resposta.user.nome}!`);
    navigate("/produtos", { replace: true });

  } catch (error) {
    setLoading(false);

    if (error.response?.status === 401) {
      setSenhaErro("Email ou senha incorretos.");
    } else {
      toast.error("Erro ao conectar ao servidor.");
    }
  }
};


  return (
    <div className="bg-indigo-950/90 relative flex min-h-screen w-full items-center justify-center overflow-hidden p-4">
      <div className="z-10 w-full max-w-6xl">
        <div className="bg-white overflow-hidden rounded-4xl shadow-2xl">
          <div className="grid min-h-[400px] lg:grid-cols-2">
            
            {/* Banner Esquerdo */}
            <div
              className="brand-side relative m-4 rounded-4xl bg-cover bg-center bg-no-repeat p-12 overflow-hidden w-full h-[300px] lg:h-auto"
              style={{ backgroundImage: `url(${banner})` }}
            ></div>

            {/* Formulário */}
            <div className="flex flex-col justify-center p-12">
              <div className="mx-auto w-full max-w-md">
                <div className="mb-8 text-center">
                  <h2 className="text-3xl font-light uppercase">
                    Bem-vindo de volta
                  </h2>
                  <p className="mt-2 text-sm text-stone-600">
                    Faça login para entrar na sua conta
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* EMAIL */}
                  <div>
                    <label className="mb-2 block text-sm font-medium uppercase">
                      Endereço de email
                    </label>

                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />

                      <input
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          setEmailErro("");
                        }}
                        className={`border block w-full rounded-lg py-3 pr-3 pl-10 text-sm ${
                          emailErro ? "border-red-500" : "border-gray-300"
                        }`}
                        placeholder="Seu email"
                      />
                    </div>

                    {emailErro && (
                      <p className="text-red-500 text-xs mt-1">{emailErro}</p>
                    )}
                  </div>

                  {/* SENHA */}
                  <div>
                    <label className="mb-2 block text-sm font-medium uppercase">
                      Sua Senha
                    </label>

                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />

                      <input
                        type={showPassword ? "text" : "password"}
                        value={password}
                        onChange={(e) => {
                          setPassword(e.target.value);
                          setSenhaErro("");
                        }}
                        className={`border block w-full rounded-lg py-3 pr-12 pl-10 text-sm ${
                          senhaErro ? "border-red-500" : "border-gray-300"
                        }`}
                        placeholder="Sua senha"
                      />

                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute inset-y-0 right-0 flex items-center pr-3"
                      >
                        {showPassword ? (
                          <EyeOff className="h-5 w-5 text-gray-400" />
                        ) : (
                          <Eye className="h-5 w-5 text-gray-400" />
                        )}
                      </button>
                    </div>

                    {senhaErro && (
                      <p className="text-red-500 text-xs mt-1">{senhaErro}</p>
                    )}
                  </div>

                  {/* BOTÃO */}
                  <Button
                    type="submit"
                    disabled={loading}
                    className="bg-indigo-900 w-full text-white py-3 rounded-lg flex items-center justify-center"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="h-5 w-5 animate-spin" />
                        <span className="ml-2">Entrando...</span>
                      </>
                    ) : (
                      "Entrar"
                    )}
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
