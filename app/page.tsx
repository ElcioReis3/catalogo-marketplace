"use client";


import { useCart } from "@/lib/useCart";
import { useUser } from "@/lib/useUser";
import { cartCount } from "@/lib/utils";
import { CATEGORIES, PRODUCTS, CONFIG } from "@/lib/data";
import type { Product } from "@/types";
import { Toaster } from "sonner";
import { useCallback, useMemo, useState } from "react";
import { Input } from "@/components/ui/input";
import { LogIn, LogOut, Search, ShoppingCart, Zap } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { ProductCard } from "./components/ProductCard";
import { CartSheet } from "./components/CartSheet";
import { LoginDialog } from "./components/LoginDialog";
import { PaymentDialog } from "./components/PaymentDialog";
import { toast } from "sonner";
import { Footer } from "./components/layout/footer";

export default function CatalogPage() {
 
  const { cart, addItem, updateQty, clearCart } = useCart();
  const { user, login, logout } = useUser();

  const [category, setCategory] = useState("todos");
  const [search, setSearch]     = useState("");
  const [cartOpen, setCartOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [payOpen, setPayOpen]   = useState(false);

  const handleAdd = useCallback(
    (product: Product) => {
      addItem(product);
      toast(
    " Adicionado ao carrinho!",
    {
      duration: 2000,
    }
  );
    },
    [addItem, toast]
  );

  const handleCheckout = () => {
    if (!user) {
      setCartOpen(false);
      setLoginOpen(true);
      return;
    }
    setCartOpen(false);
    setPayOpen(true);
  };

  const handlePaySuccess = useCallback(() => {
    clearCart();
    toast(
    "🎉 Pedido realizado com sucesso!",
    {
      description: "Obrigado pela preferência!",
      duration: 3000,
    }
  );

  }, [clearCart, toast]);

  const handleLogout = () => {
    if (window.confirm("Deseja sair?")) {
      logout();
      clearCart();
    }
  };

  const filtered = useMemo(
    () =>
      PRODUCTS.filter((p) => {
        const matchCat =
          category === "todos" ||
          p.category === category ||
          (category === "lancamentos" && p.isNew);
        const q = search.toLowerCase();
        const matchQ =
          !q ||
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q);
        return matchCat && matchQ;
      }),
    [category, search]
  );

  const count = cartCount(cart);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* ── HEADER ─────────────────────────────── */}
      <header className="sticky top-0 z-50 bg-background/90 backdrop-blur border-b border-border/40">
        <div className="max-w-6xl mx-auto flex items-center gap-3 h-16 px-4">
          {/* Logo */}
          <div className="flex flex-col leading-none flex-1 min-w-fit">
            <span className="text-xl font-bold text-orange-500 tracking-tight">
              {CONFIG.STORE_NAME}
            </span>
            <span className="text-[10px] text-muted-foreground uppercase tracking-widest">
              Delivery &amp; Catálogo
            </span>
          </div>

          {/* Search — desktop */}
          <div className="relative flex-[2] hidden sm:block">
            <Search
              size={15}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            />
            <Input
              placeholder="Buscar no cardápio..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 h-10 rounded-xl border-border/50 bg-muted/40"
            />
          </div>

          {/* Auth */}
          {user ? (
            <button
              className="flex items-center gap-2 cursor-pointer"
              onClick={handleLogout}
              title="Sair"
            >
              <Avatar className="h-8 w-8">
                <AvatarFallback className="bg-orange-500 text-white text-xs font-semibold">
                  {user.avatar}
                </AvatarFallback>
              </Avatar>
              <span className="hidden sm:block text-sm font-medium">
                {user.name.split(" ")[0]}
              </span>
              <LogOut size={14} className="text-muted-foreground hidden sm:block" />
            </button>
          ) : (
            <Button
              variant="outline"
              size="sm"
              className="rounded-xl font-medium border-border/50 hidden sm:flex"
              onClick={() => setLoginOpen(true)}
            >
              <LogIn size={14} className="mr-1.5" />
              Entrar
            </Button>
          )}

          {/* Cart button */}
          <Button
            className="relative bg-orange-500 hover:bg-orange-600 text-white rounded-xl font-semibold h-10 px-4"
            onClick={() => setCartOpen(true)}
          >
            <ShoppingCart size={16} className="mr-1.5" />
            <span className="hidden sm:inline">Carrinho</span>
            {count > 0 && (
              <span className="absolute -top-2 -right-2 bg-white text-orange-500 text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-orange-500">
                {count}
              </span>
            )}
          </Button>
        </div>

        {/* Search — mobile */}
        <div className="sm:hidden px-4 pb-3 relative">
          <Search
            size={15}
            className="absolute left-7 top-1/2 -translate-y-1/2 text-muted-foreground"
          />
          <Input
            placeholder="Buscar no cardápio..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 h-10 rounded-xl border-border/50 bg-muted/40"
          />
        </div>
      </header>

      {/* ── HERO ────────────────────────────────── */}
      <section className="bg-gradient-to-br from-orange-950/30 via-background to-background px-4 py-10 border-b border-border/30">
        <div className="max-w-6xl mx-auto">
          <Badge
            variant="outline"
            className="border-orange-500/40 text-orange-500 font-medium mb-4 gap-1.5"
          >
            <Zap size={11} fill="currentColor" />
            Aberto agora · 30–45 min
          </Badge>
          <h1 className="text-4xl sm:text-5xl font-bold leading-[1.05] mb-3">
            O melhor<br />
            <span className="text-orange-500">sabor da cidade</span>
          </h1>
          <p className="text-muted-foreground text-base mb-6">
            Peça online, pague com Stripe ou via WhatsApp
          </p>
          <div className="flex flex-wrap gap-8">
            {(
              [
                ["4.9★", "Avaliação"],
                ["2.1k+", "Pedidos"],
                ["30min", "Entrega"],
                ["100%", "Garantido"],
              ] as [string, string][]
            ).map(([n, l]) => (
              <div key={l}>
                <p className="text-orange-500 font-bold text-xl leading-none">{n}</p>
                <p className="text-muted-foreground text-xs uppercase tracking-widest mt-0.5">
                  {l}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CATEGORY BAR ────────────────────────── */}
      <div className="sticky top-16 z-40 bg-background/90 backdrop-blur border-b border-border/40">
        <div className="max-w-6xl mx-auto px-4">
          <ScrollArea aria-orientation="horizontal" className="w-full">
            <div className="flex gap-2 py-3 w-max">
              {CATEGORIES.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setCategory(c.id)}
                  className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all border ${
                    category === c.id
                      ? "bg-orange-500 text-white border-orange-500"
                      : "border-border/40 text-muted-foreground hover:border-border hover:text-foreground"
                  }`}
                >
                  <span className="text-sm">{c.icon}</span>
                  {c.label}
                </button>
              ))}
            </div>
          </ScrollArea>
        </div>
      </div>

      {/* ── PRODUCTS ────────────────────────────── */}
      <main className="max-w-6xl mx-auto px-4 py-6">
        {search && (
          <p className="text-sm text-muted-foreground mb-4">
            {filtered.length} resultado{filtered.length !== 1 ? "s" : ""} para{" "}
            <strong className="text-foreground">&ldquo;{search}&rdquo;</strong>
          </p>
        )}

        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-muted-foreground gap-3">
            <span className="text-5xl">😕</span>
            <p className="font-semibold">Nenhum item encontrado</p>
            <p className="text-sm">Tente outro termo ou categoria</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filtered.map((p:any) => (
              <ProductCard key={p.id} product={p} onAdd={handleAdd} />
            ))}
          </div>
        )}
        <div className="h-16" />
      </main>

      {/* ── PANELS ──────────────────────────────── */}
      <CartSheet
        open={cartOpen}
        onOpenChange={setCartOpen}
        cart={cart}
        onUpdate={updateQty}
        onCheckout={handleCheckout}
      />

      <LoginDialog
        open={loginOpen}
        onOpenChange={setLoginOpen}
        onLogin={(u:any) => {
          login(u);
         toast(
  `Bem-vindo, ${u.name.split(" ")[0]}!`,
  {
    description: "Login realizado com sucesso.",
    duration: 2000,
  }
);
        }}
      />

      <PaymentDialog
        open={payOpen}
        onOpenChange={setPayOpen}
        cart={cart}
        onSuccess={handlePaySuccess}
      />

      <Toaster />
      <div>
        <Footer/>
      </div>
    </div>
  );
}
