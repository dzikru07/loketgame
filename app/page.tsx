"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import { games, money, promos, type Game } from "@/lib/data";

type Page =
  | "home"
  | "explore"
  | "game"
  | "guide"
  | "download"
  | "hub"
  | "promos"
  | "checkout"
  | "track"
  | "help"
  | "admin"
  | "about";
type OrderStatus =
  | "Menunggu Pembayaran"
  | "Dibayar"
  | "Diproses"
  | "Sukses"
  | "Dibatalkan";
type Order = {
  id: string;
  createdAt: string;
  gameId: string;
  gameName: string;
  gameImage: string;
  packageName: string;
  basePrice: number;
  discount: number;
  fee: number;
  total: number;
  playerId: string;
  serverId: string;
  email: string;
  payment: string;
  status: OrderStatus;
  coupon: string;
};

type RouteState = { page: Page; gameId?: string; orderId?: string };

const featuredIds = [
  "mobile-legends",
  "genshin-impact",
  "free-fire",
  "pubg-mobile",
  "valorant",
  "honkai-star-rail",
  "zenless-zone-zero",
  "wuthering-waves",
  "marvel-rivals",
];
const featuredWorlds = featuredIds
  .map((id) => games.find((game) => game.id === id))
  .filter((game): game is Game => Boolean(game));
const noServerGames = new Set([
  "valorant",
  "roblox",
  "efootball",
  "apex-legends",
  "cod-warzone",
  "fortnite",
  "marvel-rivals",
  "steam-wallet",
  "playstation-store",
]);
const paymentMethods = [
  "QRIS",
  "DANA",
  "GoPay",
  "Virtual Account",
  "ShopeePay",
  "Retail",
];
const orderStatuses: OrderStatus[] = [
  "Menunggu Pembayaran",
  "Dibayar",
  "Diproses",
  "Sukses",
  "Dibatalkan",
];

const getRoute = (): RouteState => {
  if (typeof window === "undefined") return { page: "home" };
  const path = window.location.hash
    .replace(/^#\/?/, "")
    .split("/")
    .filter(Boolean);
  const page = (path[0] || "home") as Page;
  if (page === "game" && path[1]) return { page, gameId: path[1] };
  if (page === "guide" && path[1]) return { page, gameId: path[1] };
  if (page === "download" && path[1]) return { page, gameId: path[1] };
  if (page === "track" && path[1])
    return { page, orderId: path[1].toUpperCase() };
  const allowed: Page[] = [
    "home",
    "explore",
    "promos",
    "checkout",
    "track",
    "help",
    "admin",
    "about",
    "hub",
  ];
  return { page: allowed.includes(page) ? page : "home" };
};

function Icon({ name, size = 18 }: { name: string; size?: number }) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };
  const map: Record<string, ReactNode> = {
    search: (
      <>
        <circle cx="10.8" cy="10.8" r="6.6" />
        <path d="m16 16 4.5 4.5" />
      </>
    ),
    arrow: (
      <>
        <path d="M4 12h15M13 6l6 6-6 6" />
      </>
    ),
    chevron: <path d="m9 18 6-6-6-6" />,
    heart: (
      <path d="M20.8 8.8c0 4.2-8.8 10-8.8 10s-8.8-5.8-8.8-10A4.5 4.5 0 0 1 12 6.4a4.5 4.5 0 0 1 8.8 2.4Z" />
    ),
    game: (
      <>
        <path d="M6.5 8h11a4 4 0 0 1 3.8 5l-1 3.2a2.7 2.7 0 0 1-4.4 1.2L14 15H10l-1.9 2.4a2.7 2.7 0 0 1-4.4-1.2l-1-3.2a4 4 0 0 1 3.8-5Z" />
        <path d="M7 11v4m-2-2h4m7-1h.01M18 14h.01" />
      </>
    ),
    shield: (
      <>
        <path d="M12 3 20 6v5.5c0 5-3.4 8.1-8 9.5-4.6-1.4-8-4.5-8-9.5V6l8-3Z" />
        <path d="m8.5 12 2.2 2.2 4.8-5" />
      </>
    ),
    zap: <path d="m13 2-9 12h7l-1 8 10-13h-7l1-7Z" />,
    menu: <path d="M4 7h16M4 12h16M4 17h16" />,
    close: <path d="m6 6 12 12M18 6 6 18" />,
    help: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M9.8 9a2.3 2.3 0 1 1 3.8 1.7c-1 .8-1.6 1.2-1.6 2.8m0 3h.01" />
      </>
    ),
    download: (
      <>
        <path d="M12 3v12m-5-5 5 5 5-5" />
        <path d="M5 18v3h14v-3" />
      </>
    ),
    book: (
      <>
        <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21V5.5Z" />
        <path d="M4 17a2.5 2.5 0 0 1 2.5-2.5H20M8 7h8" />
      </>
    ),
    user: (
      <>
        <circle cx="12" cy="8" r="3.6" />
        <path d="M4.5 20c.7-3.4 3.2-5.2 7.5-5.2s6.8 1.8 7.5 5.2" />
      </>
    ),
    receipt: (
      <>
        <path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3Z" />
        <path d="M9 8h6m-6 4h6m-6 4h3" />
      </>
    ),
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
    star: (
      <path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9L12 3Z" />
    ),
    filter: (
      <>
        <path d="M4 6h16M7 12h10m-7 6h4" />
        <circle cx="9" cy="6" r="1.2" fill="currentColor" />
        <circle cx="15" cy="12" r="1.2" fill="currentColor" />
      </>
    ),
    mail: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m4 7 8 6 8-6" />
      </>
    ),
    copy: (
      <>
        <rect x="8" y="8" width="12" height="12" rx="2" />
        <path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3" />
      </>
    ),
    spark: (
      <>
        <path d="m12 2 1.6 6.4L20 10l-6.4 1.6L12 18l-1.6-6.4L4 10l6.4-1.6L12 2Z" />
        <path d="m19 15 .7 2.3L22 18l-2.3.7L19 21l-.7-2.3L16 18l2.3-.7L19 15Z" />
      </>
    ),
    sun: (
      <>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
      </>
    ),
    moon: (
      <path d="M20.2 15.4A8.5 8.5 0 0 1 8.6 3.8 8.6 8.6 0 1 0 20.2 15.4Z" />
    ),
  };
  return <svg {...common}>{map[name] ?? map.spark}</svg>;
}

function GameImage({
  game,
  className = "",
  eager = false,
}: {
  game: Game;
  className?: string;
  eager?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [game.image]);
  return (
    <div
      className={`game-image ${className}`}
      style={{ "--game-accent": game.accent } as CSSProperties}
    >
      {!failed ? (
        <img
          src={game.image}
          alt={`${game.name} artwork`}
          loading={eager ? "eager" : "lazy"}
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="image-fallback">
          <span>{game.short}</span>
          <b>WORLD ART</b>
        </div>
      )}
      <div className="image-shade" />
    </div>
  );
}

function Brand({ onClick }: { onClick: () => void }) {
  return (
    <button
      className="brand-lockup"
      onClick={onClick}
      aria-label="LoketGame beranda"
    >
      <img src="/brand/loketgame-mark.png" alt="" />
      <span className="brand-wordmark">
        <b>
          LOKET<span>GAME</span>
        </b>
        <small>ENTER YOUR GAMEVERSE</small>
      </span>
    </button>
  );
}

function GameCard({
  game,
  favorite,
  onOpen,
  onFavorite,
  layout = "grid",
}: {
  game: Game;
  favorite: boolean;
  onOpen: () => void;
  onFavorite: () => void;
  layout?: "grid" | "wide";
}) {
  return (
    <article
      className={`game-card ${layout === "wide" ? "game-card-wide" : ""}`}
      style={{ "--game-accent": game.accent } as CSSProperties}
    >
      <button
        className="card-art-button"
        onClick={onOpen}
        aria-label={`Lihat ${game.name}`}
      >
        <GameImage game={game} />
        <span className="card-art-label">
          <i>{game.category}</i>
          <b>{game.badge || game.genre}</b>
        </span>
        <span className="card-art-action">
          OPEN WORLD <Icon name="arrow" size={15} />
        </span>
      </button>
      <div className="game-card-content">
        <div className="game-card-heading">
          <div>
            <span className="game-card-kicker">{game.genre}</span>
            <h3>{game.short}</h3>
          </div>
          <button
            className={`favorite ${favorite ? "selected" : ""}`}
            onClick={onFavorite}
            aria-label="Simpan favorit"
          >
            <Icon name="heart" size={17} />
          </button>
        </div>
        <div className="game-card-foot">
          <div>
            <small>TOP UP FROM</small>
            <strong>
              {money(Math.min(...game.packages.map((pack) => pack.price)))}
            </strong>
          </div>
          <button onClick={onOpen}>
            TOP UP <Icon name="arrow" size={14} />
          </button>
        </div>
      </div>
    </article>
  );
}

function Status({ value }: { value: OrderStatus }) {
  const cls =
    value === "Sukses"
      ? "success"
      : value === "Dibatalkan"
        ? "danger"
        : value === "Diproses"
          ? "processing"
          : value === "Dibayar"
            ? "paid"
            : "pending";
  return (
    <span className={`status ${cls}`}>
      <i />
      {value}
    </span>
  );
}

export default function HomePage() {
  const [page, setPage] = useState<Page>("home");
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [selectedGameId, setSelectedGameId] = useState(games[0].id);
  const [selectedPackId, setSelectedPackId] = useState(
    games[0].packages[1]?.id || games[0].packages[0].id,
  );
  const [worldIndex, setWorldIndex] = useState(0);
  const [rotationPaused, setRotationPaused] = useState(false);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Semua");
  const [sort, setSort] = useState("popular");
  const [favorites, setFavorites] = useState<string[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [gameEnabled, setGameEnabled] = useState<Record<string, boolean>>({});
  const [playerId, setPlayerId] = useState("");
  const [serverId, setServerId] = useState("");
  const [email, setEmail] = useState("");
  const [coupon, setCoupon] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState("");
  const [couponMessage, setCouponMessage] = useState("");
  const [payment, setPayment] = useState("QRIS");
  const [trackInput, setTrackInput] = useState("");
  const [activeOrderId, setActiveOrderId] = useState("");
  const [adminTab, setAdminTab] = useState("overview");
  const [adminQuery, setAdminQuery] = useState("");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [toast, setToast] = useState("");
  const [ready, setReady] = useState(false);

  const selectedGame =
    games.find((game) => game.id === selectedGameId) ?? games[0];
  const selectedPack =
    selectedGame.packages.find((pack) => pack.id === selectedPackId) ??
    selectedGame.packages[0];
  const activeWorld = featuredWorlds[worldIndex] ?? games[0];
  const activeOrder = orders.find(
    (order) => order.id === (activeOrderId || trackInput).toUpperCase(),
  );
  const visibleGames = useMemo(
    () => games.filter((game) => gameEnabled[game.id] !== false),
    [gameEnabled],
  );
  const filteredGames = useMemo(() => {
    let list = visibleGames.filter(
      (game) =>
        (category === "Semua" ||
          (category === "Favorit"
            ? favorites.includes(game.id)
            : game.category === category)) &&
        `${game.name} ${game.genre} ${game.currency}`
          .toLowerCase()
          .includes(query.toLowerCase()),
    );
    if (sort === "harga-rendah")
      list = [...list].sort(
        (a, b) =>
          Math.min(...a.packages.map((p) => p.price)) -
          Math.min(...b.packages.map((p) => p.price)),
      );
    if (sort === "nama")
      list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    if (sort === "harga-tinggi")
      list = [...list].sort(
        (a, b) =>
          Math.max(...b.packages.map((p) => p.price)) -
          Math.max(...a.packages.map((p) => p.price)),
      );
    return list;
  }, [visibleGames, category, favorites, query, sort]);

  useEffect(() => {
    try {
      const savedTheme = localStorage.getItem("loketgame_theme_v4");
      if (savedTheme === "light" || savedTheme === "dark") setTheme(savedTheme);
      const savedOrders = localStorage.getItem("loketgame_orders_v4");
      const savedFavorites = localStorage.getItem("loketgame_favorites_v4");
      const savedEnabled = localStorage.getItem("loketgame_enabled_v4");
      if (savedOrders) setOrders(JSON.parse(savedOrders) as Order[]);
      if (savedFavorites) setFavorites(JSON.parse(savedFavorites) as string[]);
      if (savedEnabled)
        setGameEnabled(JSON.parse(savedEnabled) as Record<string, boolean>);
    } catch {
      setToast(
        "Data lokal demo tidak dapat dibaca. Penyimpanan baru akan digunakan.",
      );
    }
    const route = getRoute();
    setPage(route.page);
    if (route.gameId && games.some((game) => game.id === route.gameId))
      setSelectedGameId(route.gameId);
    if (route.orderId) {
      setActiveOrderId(route.orderId);
      setTrackInput(route.orderId);
    }
    setReady(true);
    const onHash = () => {
      const next = getRoute();
      setPage(next.page);
      if (next.gameId && games.some((game) => game.id === next.gameId))
        setSelectedGameId(next.gameId);
      if (next.orderId) {
        setActiveOrderId(next.orderId);
        setTrackInput(next.orderId);
      } else if (next.page === "track") setActiveOrderId("");
      window.scrollTo({ top: 0, behavior: "smooth" });
      setMobileMenu(false);
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document
      .querySelector<HTMLMetaElement>('meta[name="theme-color"]')
      ?.setAttribute("content", theme === "light" ? "#edf3fb" : "#060b17");
    if (ready) localStorage.setItem("loketgame_theme_v4", theme);
  }, [theme, ready]);
  useEffect(() => {
    if (ready)
      localStorage.setItem("loketgame_orders_v4", JSON.stringify(orders));
  }, [orders, ready]);
  useEffect(() => {
    if (ready)
      localStorage.setItem("loketgame_favorites_v4", JSON.stringify(favorites));
  }, [favorites, ready]);
  useEffect(() => {
    if (ready)
      localStorage.setItem("loketgame_enabled_v4", JSON.stringify(gameEnabled));
  }, [gameEnabled, ready]);
  useEffect(() => {
    if (page !== "home" || rotationPaused) return;
    const timer = window.setInterval(
      () => setWorldIndex((index) => (index + 1) % featuredWorlds.length),
      9000,
    );
    return () => window.clearInterval(timer);
  }, [page, rotationPaused]);
  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(""), 3000);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const navigate = useCallback((path: string) => {
    setMobileMenu(false);
    const nextHash = `#/${path.replace(/^\//, "")}`;
    if (window.location.hash === nextHash) {
      const route = getRoute();
      setPage(route.page);
    } else window.location.hash = nextHash;
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const openGame = (game: Game) => {
    setSelectedGameId(game.id);
    setSelectedPackId(
      game.packages.find((pack) => pack.popular)?.id ?? game.packages[0].id,
    );
    setPlayerId("");
    setServerId("");
    setCoupon("");
    setAppliedCoupon("");
    navigate(`game/${game.id}`);
  };

  const toggleFavorite = (id: string) => {
    setFavorites((current) =>
      current.includes(id)
        ? current.filter((value) => value !== id)
        : [...current, id],
    );
    setToast(
      favorites.includes(id)
        ? "Dihapus dari daftar favorit"
        : "Ditambahkan ke daftar favorit",
    );
  };

  const discountValue = useMemo(() => {
    if (appliedCoupon === "GAMER10")
      return Math.round(selectedPack.price * 0.1);
    if (appliedCoupon === "NEWPLAYER5")
      return Math.round(selectedPack.price * 0.05);
    if (appliedCoupon === "SQUAD25" && selectedPack.price >= 75000) return 2500;
    return 0;
  }, [appliedCoupon, selectedPack.price]);
  const total = selectedPack.price - discountValue + 1000;

  const applyCoupon = () => {
    const code = coupon.trim().toUpperCase();
    if (["GAMER10", "NEWPLAYER5", "SQUAD25"].includes(code)) {
      setAppliedCoupon(code);
      setCouponMessage(`${code} diterapkan pada simulasi checkout.`);
    } else {
      setAppliedCoupon("");
      setCouponMessage(
        "Kode tidak dikenali. Coba GAMER10, NEWPLAYER5, atau SQUAD25.",
      );
    }
  };

  const startCheckout = () => {
    if (!playerId.trim()) {
      setToast("Masukkan Player ID terlebih dahulu.");
      return;
    }
    if (!noServerGames.has(selectedGame.id) && !serverId.trim()) {
      setToast("Masukkan Server / Zone ID terlebih dahulu.");
      return;
    }
    navigate("checkout");
  };

  const createOrder = () => {
    if (!email.includes("@")) {
      setToast("Masukkan email yang valid untuk invoice demo.");
      return;
    }
    const id = `LG${new Date().toISOString().slice(2, 10).split("-").join("")}${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
    const order: Order = {
      id,
      createdAt: new Date().toISOString(),
      gameId: selectedGame.id,
      gameName: selectedGame.name,
      gameImage: selectedGame.image,
      packageName: selectedPack.name,
      basePrice: selectedPack.price,
      discount: discountValue,
      fee: 1000,
      total,
      playerId: playerId.trim(),
      serverId: serverId.trim(),
      email: email.trim(),
      payment,
      status: "Menunggu Pembayaran",
      coupon: appliedCoupon,
    };
    setOrders((current) => [order, ...current]);
    setActiveOrderId(id);
    setTrackInput(id);
    navigate(`track/${id}`);
    setToast("Invoice demo berhasil dibuat.");
  };

  const updateOrder = (id: string, status: OrderStatus) =>
    setOrders((current) =>
      current.map((order) => (order.id === id ? { ...order, status } : order)),
    );
  const copyValue = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setToast("Berhasil disalin.");
    } catch {
      setToast(value);
    }
  };
  const downloadOrders = () => {
    const blob = new Blob([JSON.stringify(orders, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "loketgame-demo-orders.json";
    anchor.click();
    URL.revokeObjectURL(url);
  };

  const renderCards = (list: Game[], wide = false) =>
    list.map((game) => (
      <GameCard
        key={game.id}
        game={game}
        favorite={favorites.includes(game.id)}
        onOpen={() => openGame(game)}
        onFavorite={() => toggleFavorite(game.id)}
        layout={wide ? "wide" : "grid"}
      />
    ));
  const heroStyle = { "--world-accent": activeWorld.accent } as CSSProperties;

  return (
    <main className="app-shell" style={heroStyle}>
      <div className="ambient-orb orb-a" />
      <div className="ambient-orb orb-b" />
      <div className="announcement">
        <div className="wide-container announcement-inner">
          <span className="announcement-live">
            <i /> GAMEVERSE PORTAL
          </span>
          <span>
            Jelajahi dunia game. Temukan panduan. Isi kebutuhan gaming.
          </span>
          <button onClick={() => navigate("promos")}>
            Lihat promo demo <Icon name="arrow" size={13} />
          </button>
        </div>
      </div>
      <header className="site-header">
        <div className="wide-container header-inner">
          <Brand onClick={() => navigate("home")} />
          <button
            className="mobile-nav-trigger"
            onClick={() => setMobileMenu(!mobileMenu)}
            aria-label="Buka navigasi"
          >
            <Icon name={mobileMenu ? "close" : "menu"} />
          </button>
          <nav className={`main-navigation ${mobileMenu ? "is-open" : ""}`}>
            <button
              className={page === "home" ? "active" : ""}
              onClick={() => navigate("home")}
            >
              Home
            </button>
            <button
              className={page === "explore" || page === "game" ? "active" : ""}
              onClick={() => navigate("explore")}
            >
              Game Worlds
            </button>
            <button
              className={page === "hub" ? "active" : ""}
              onClick={() => navigate("hub")}
            >
              Game Hub
            </button>
            <button
              className={page === "guide" ? "active" : ""}
              onClick={() => navigate(`guide/${selectedGame.id}`)}
            >
              Guides
            </button>
            <button
              className={page === "download" ? "active" : ""}
              onClick={() => navigate(`download/${selectedGame.id}`)}
            >
              Download
            </button>
            <button
              className={page === "promos" ? "active" : ""}
              onClick={() => navigate("promos")}
            >
              Promo
            </button>
          </nav>
          <div className="header-tools">
            <button className="header-track" onClick={() => navigate("track")}>
              <Icon name="receipt" size={16} /> Cek pesanan
            </button>
            <button
              className="theme-toggle"
              onClick={() =>
                setTheme((current) => (current === "dark" ? "light" : "dark"))
              }
              aria-label={
                theme === "dark" ? "Aktifkan light mode" : "Aktifkan dark mode"
              }
              title={theme === "dark" ? "Light mode" : "Dark mode"}
            >
              <Icon name={theme === "dark" ? "sun" : "moon"} size={16} />
              <span>{theme === "dark" ? "LIGHT" : "DARK"}</span>
            </button>
            <button
              className="header-topup"
              onClick={() => navigate("explore")}
            >
              <Icon name="zap" size={15} /> TOP UP
            </button>
          </div>
        </div>
      </header>

      {page === "home" && (
        <>
          <section
            className="world-hero"
            onMouseEnter={() => setRotationPaused(true)}
            onMouseLeave={() => setRotationPaused(false)}
          >
            <div
              className="hero-backdrop"
              key={activeWorld.id}
              style={{ "--hero-accent": activeWorld.accent } as CSSProperties}
            >
              <GameImage
                game={activeWorld}
                eager
                className="hero-background-image"
              />
              <div className="hero-gradient" />
              <div className="hero-scanlines" />
              <div className="hero-grid" />
            </div>
            <div className="wide-container hero-inner">
              <div className="hero-copy">
                <div className="hero-overline">
                  <span className="pulse-dot" /> THE GAMING UNIVERSE / EST.
                  LOKETGAME
                </div>
                <h1>
                  ENTER THE
                  <br />
                  <span>GAMEVERSE.</span>
                </h1>
                <p>
                  Temukan game favoritmu, pelajari dunianya, dan siapkan item
                  untuk petualangan berikutnya. Semua ada dalam satu portal.
                </p>
                <div className="hero-actions">
                  <button
                    className="btn-gold"
                    onClick={() => navigate("explore")}
                  >
                    EXPLORE GAME WORLDS <Icon name="arrow" size={17} />
                  </button>
                  <button
                    className="btn-glass"
                    onClick={() => navigate(`guide/${activeWorld.id}`)}
                  >
                    <Icon name="book" size={16} /> Baca panduan
                  </button>
                </div>
                <div className="hero-facts">
                  <span>
                    <b>{games.length.toString().padStart(2, "0")}</b>
                    <small>GAME WORLDS</small>
                  </span>
                  <i />
                  <span>
                    <b>03</b>
                    <small>PLAYER GUIDES</small>
                  </span>
                  <i />
                  <span>
                    <b>24/7</b>
                    <small>EXPLORE ANYTIME</small>
                  </span>
                </div>
              </div>
              <div className="hero-feature">
                <div className="feature-topline">
                  <span>
                    FEATURED WORLD / {String(worldIndex + 1).padStart(2, "0")}
                  </span>
                  <span>
                    <i /> ROTATING WORLD
                  </span>
                </div>
                <div className="feature-emblem">
                  <img src={activeWorld.image} alt="" />
                </div>
                <div className="feature-bottom">
                  <div>
                    <small>NOW EXPLORING</small>
                    <h2>{activeWorld.short}</h2>
                    <span>{activeWorld.genre}</span>
                  </div>
                  <button onClick={() => openGame(activeWorld)}>
                    OPEN WORLD <Icon name="arrow" size={16} />
                  </button>
                </div>
              </div>
            </div>
            <div className="hero-bottom-line">
              <div className="wide-container hero-bottom-inner">
                <div className="world-rotation-label">
                  <span>SELECT YOUR WORLD</span>
                  <small>
                    ROTATION {String(worldIndex + 1).padStart(2, "0")} /{" "}
                    {String(featuredWorlds.length).padStart(2, "0")}
                  </small>
                </div>
                <div className="world-selector">
                  {featuredWorlds.map((game, index) => (
                    <button
                      key={game.id}
                      className={index === worldIndex ? "selected" : ""}
                      style={{ "--world-color": game.accent } as CSSProperties}
                      onClick={() => setWorldIndex(index)}
                      aria-label={`Pilih ${game.short}`}
                    >
                      <img src={game.image} alt="" />
                      <span>{game.short}</span>
                    </button>
                  ))}
                </div>
                <button
                  className="rotation-toggle"
                  onClick={() => setRotationPaused(!rotationPaused)}
                >
                  {rotationPaused ? "▶ PLAY" : "Ⅱ PAUSE"}
                </button>
              </div>
            </div>
          </section>

          <section className="quick-entry wide-container">
            <div className="quick-entry-title">
              <span className="section-kicker">PORTAL SHORTCUTS</span>
              <h2>What are you looking for?</h2>
            </div>
            <div className="shortcut-grid">
              <button onClick={() => navigate("explore")}>
                <span className="shortcut-icon">
                  <Icon name="game" size={23} />
                </span>
                <b>Top Up Game</b>
                <small>Pilih item & nominal</small>
                <Icon name="arrow" size={15} />
              </button>
              <button onClick={() => navigate(`guide/${selectedGame.id}`)}>
                <span className="shortcut-icon purple">
                  <Icon name="book" size={23} />
                </span>
                <b>Game Guides</b>
                <small>Kenali cara bermain</small>
                <Icon name="arrow" size={15} />
              </button>
              <button onClick={() => navigate(`download/${selectedGame.id}`)}>
                <span className="shortcut-icon cyan">
                  <Icon name="download" size={23} />
                </span>
                <b>Download Center</b>
                <small>Temukan kanal resmi</small>
                <Icon name="arrow" size={15} />
              </button>
              <button onClick={() => navigate("track")}>
                <span className="shortcut-icon gold">
                  <Icon name="receipt" size={23} />
                </span>
                <b>Order Tracker</b>
                <small>Lacak invoice demo</small>
                <Icon name="arrow" size={15} />
              </button>
            </div>
          </section>

          <section className="wide-container content-section featured-section">
            <div className="section-heading">
              <div>
                <span className="section-kicker">DISCOVER THE MULTIVERSE</span>
                <h2>
                  Featured <em>worlds</em>
                </h2>
                <p>
                  Masuk ke dunia pilihan dan lihat apa yang bisa kamu jelajahi.
                </p>
              </div>
              <button
                className="text-arrow"
                onClick={() => navigate("explore")}
              >
                VIEW ALL GAMES <Icon name="arrow" size={16} />
              </button>
            </div>
            <div className="featured-world-grid">
              {featuredWorlds.slice(0, 4).map((game, index) => (
                <button
                  className={`featured-world-card featured-world-${index + 1}`}
                  key={game.id}
                  style={{ "--world-accent": game.accent } as CSSProperties}
                  onClick={() => openGame(game)}
                >
                  <GameImage game={game} />
                  <span className="featured-world-index">
                    WORLD / 0{index + 1}
                  </span>
                  <span className="featured-world-name">
                    <small>
                      {game.category} · {game.genre}
                    </small>
                    <b>{game.name}</b>
                    <i>
                      EXPLORE WORLD <Icon name="arrow" size={14} />
                    </i>
                  </span>
                </button>
              ))}
            </div>
          </section>

          <section className="wide-container content-section catalog-home-section">
            <div className="section-heading">
              <div>
                <span className="section-kicker">MULTIVERSE ITEM TERMINAL</span>
                <h2>
                  Choose your <em>loadout</em>
                </h2>
                <p>
                  Langsung pilih game dan buka terminal top-up. Nominal serta
                  harga ditampilkan sebagai contoh demo.
                </p>
              </div>
              <button
                className="text-arrow"
                onClick={() => navigate("explore")}
              >
                OPEN GAME DIRECTORY <Icon name="arrow" size={16} />
              </button>
            </div>
            <div className="home-game-grid">
              {renderCards(visibleGames.slice(0, 8))}
            </div>
            <div className="center-action">
              <button
                className="btn-outline-wide"
                onClick={() => navigate("explore")}
              >
                EXPLORE ALL {games.length} WORLDS{" "}
                <Icon name="arrow" size={16} />
              </button>
            </div>
          </section>

          <section className="wide-container content-section guide-feature">
            <div className="guide-feature-art">
              <GameImage
                game={
                  games.find((game) => game.id === "genshin-impact") ?? games[0]
                }
              />
              <div className="guide-art-stamp">
                FIELD
                <br />
                GUIDE
                <br />
                <b>01</b>
              </div>
            </div>
            <div className="guide-feature-copy">
              <span className="section-kicker">PLAYER KNOWLEDGE BASE</span>
              <h2>
                Know the world.
                <br />
                <em>Master the game.</em>
              </h2>
              <p>
                Setiap game punya mekanik, mode, dan kebutuhan yang berbeda.
                Buka panduan untuk mengenali dasar permainan, tips awal, serta
                hal yang perlu diketahui sebelum mulai.
              </p>
              <div className="guide-feature-links">
                <button onClick={() => navigate(`guide/${selectedGame.id}`)}>
                  <Icon name="book" /> HOW TO PLAY{" "}
                  <Icon name="arrow" size={14} />
                </button>
                <button onClick={() => navigate(`download/${selectedGame.id}`)}>
                  <Icon name="download" /> HOW TO DOWNLOAD{" "}
                  <Icon name="arrow" size={14} />
                </button>
                <button onClick={() => navigate("hub")}>
                  <Icon name="spark" /> EXPLORE GAME HUB{" "}
                  <Icon name="arrow" size={14} />
                </button>
              </div>
            </div>
          </section>

          <section className="wide-container content-section platform-band">
            <div>
              <span className="section-kicker">
                YOUR PLATFORM, YOUR ADVENTURE
              </span>
              <h2>
                Find your next <em>download.</em>
              </h2>
              <p>
                Pilih platform dan temukan kanal distribusi game. Selalu periksa
                publisher dan persyaratan perangkat sebelum mengunduh.
              </p>
            </div>
            <div className="platform-pills">
              <button onClick={() => navigate(`download/${selectedGame.id}`)}>
                <b>ANDROID</b>
                <small>Google Play</small>
              </button>
              <button onClick={() => navigate(`download/${selectedGame.id}`)}>
                <b>iOS</b>
                <small>App Store</small>
              </button>
              <button onClick={() => navigate(`download/${selectedGame.id}`)}>
                <b>PC</b>
                <small>Steam / Publisher</small>
              </button>
              <button onClick={() => navigate(`download/${selectedGame.id}`)}>
                <b>CONSOLE</b>
                <small>Official Store</small>
              </button>
            </div>
          </section>
        </>
      )}

      {page === "explore" && (
        <section className="page-main wide-container">
          <PageBanner
            eyebrow="GAME DIRECTORY / WORLD SELECT"
            title={
              <>
                Choose your <em>world.</em>
              </>
            }
            description="Jelajahi katalog game dan voucher. Buka halaman setiap game untuk membaca informasi, panduan, download, dan pilihan top-up."
            background={featuredWorlds[2] ?? games[0]}
            action={
              <span className="banner-metric">
                {visibleGames.length} WORLDS AVAILABLE
              </span>
            }
          />
          <div className="catalog-tools">
            <label className="search-field">
              <Icon name="search" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Cari judul game, genre, atau mata uang..."
              />
              <kbd>SEARCH</kbd>
            </label>
            <div className="catalog-filter-row">
              {["Semua", "Mobile", "PC", "Voucher", "Favorit"].map((item) => (
                <button
                  key={item}
                  className={category === item ? "active" : ""}
                  onClick={() => setCategory(item)}
                >
                  {item === "Favorit" ? "★ Favorit" : item}
                </button>
              ))}
            </div>
            <label className="sort-field">
              <Icon name="filter" size={15} />
              <select
                value={sort}
                onChange={(event) => setSort(event.target.value)}
              >
                <option value="popular">Rekomendasi</option>
                <option value="harga-rendah">Harga terendah</option>
                <option value="harga-tinggi">Harga tertinggi</option>
                <option value="nama">Nama A–Z</option>
              </select>
            </label>
          </div>
          <div className="catalog-status">
            <span>
              <i /> {filteredGames.length} WORLDS FOUND
            </span>
            <small>HARGA & TRANSAKSI HANYA SIMULASI</small>
          </div>
          {filteredGames.length ? (
            <div className="catalog-grid">{renderCards(filteredGames)}</div>
          ) : (
            <div className="empty-panel">
              <Icon name="search" size={28} />
              <h3>World not found</h3>
              <p>Ubah kata pencarian atau filter kategori.</p>
              <button
                className="btn-outline-wide"
                onClick={() => {
                  setQuery("");
                  setCategory("Semua");
                }}
              >
                RESET FILTER
              </button>
            </div>
          )}
        </section>
      )}

      {page === "game" && (
        <section
          className="game-page"
          style={{ "--world-accent": selectedGame.accent } as CSSProperties}
        >
          <div className="game-page-hero">
            <div className="game-page-bg">
              <GameImage
                game={selectedGame}
                eager
                className="game-page-background-image"
              />
              <div />
            </div>
            <div className="wide-container game-page-hero-inner">
              <div className="breadcrumbs">
                <button onClick={() => navigate("home")}>HOME</button>
                <span>/</span>
                <button onClick={() => navigate("explore")}>GAME WORLDS</button>
                <span>/</span>
                <b>{selectedGame.short.toUpperCase()}</b>
              </div>
              <div className="game-page-copy">
                <span className="section-kicker">
                  WORLD INTEL / {selectedGame.category.toUpperCase()} GAME
                </span>
                <h1>{selectedGame.name}</h1>
                <p>{selectedGame.description}</p>
                <div className="game-tags">
                  <span>{selectedGame.genre}</span>
                  <span>{selectedGame.platform}</span>
                  <span>{selectedGame.currency}</span>
                </div>
                <div className="game-page-actions">
                  <button
                    className="btn-gold"
                    onClick={() =>
                      document
                        .getElementById("topup-console")
                        ?.scrollIntoView({ behavior: "smooth" })
                    }
                  >
                    OPEN TOP UP TERMINAL <Icon name="arrow" />
                  </button>
                  <button
                    className="btn-glass"
                    onClick={() => navigate(`guide/${selectedGame.id}`)}
                  >
                    <Icon name="book" /> HOW TO PLAY
                  </button>
                </div>
              </div>
              <div className="game-page-art">
                <GameImage game={selectedGame} eager />
              </div>
            </div>
          </div>
          <div className="wide-container game-content-grid">
            <div className="game-info-column">
              <div className="info-tabs">
                <span className="tab-current">OVERVIEW</span>
                <button onClick={() => navigate(`guide/${selectedGame.id}`)}>
                  CARA BERMAIN
                </button>
                <button onClick={() => navigate(`download/${selectedGame.id}`)}>
                  DOWNLOAD
                </button>
              </div>
              <div className="game-overview-panel">
                <div className="panel-title">
                  <span className="section-kicker">ABOUT THIS WORLD</span>
                  <h2>
                    Kenali <em>{selectedGame.short}.</em>
                  </h2>
                </div>
                <p>
                  {selectedGame.description} Halaman ini merupakan direktori
                  informasi dan simulasi pembelian. Periksa informasi resmi
                  penerbit untuk detail akun, region, dan ketentuan game
                  terkini.
                </p>
                <div className="info-specs">
                  <div>
                    <small>GENRE</small>
                    <b>{selectedGame.genre}</b>
                  </div>
                  <div>
                    <small>PLATFORM</small>
                    <b>{selectedGame.platform}</b>
                  </div>
                  <div>
                    <small>IN-GAME CURRENCY</small>
                    <b>{selectedGame.currency}</b>
                  </div>
                  <div>
                    <small>WORLD CATEGORY</small>
                    <b>{selectedGame.category}</b>
                  </div>
                </div>
                <div className="info-quick-links">
                  <button onClick={() => navigate(`guide/${selectedGame.id}`)}>
                    <Icon name="book" /> Panduan bermain <Icon name="arrow" />
                  </button>
                  <button
                    onClick={() => navigate(`download/${selectedGame.id}`)}
                  >
                    <Icon name="download" /> Cara download <Icon name="arrow" />
                  </button>
                </div>
              </div>
              <div className="game-tip-panel">
                <span className="tip-glyph">✦</span>
                <div>
                  <b>PLAYER TIP</b>
                  <p>
                    Pastikan kamu memilih server, region, dan identitas akun
                    yang benar sebelum melakukan pembelian. Jangan pernah
                    memberikan password atau kode OTP kepada pihak lain.
                  </p>
                </div>
              </div>
            </div>
            <aside className="topup-console" id="topup-console">
              <div className="console-title">
                <div>
                  <span className="section-kicker">
                    PLAYER EQUIPMENT TERMINAL
                  </span>
                  <h2>
                    Top up <em>{selectedGame.short}</em>
                  </h2>
                </div>
                <span className="terminal-led">
                  <i /> DEMO
                </span>
              </div>
              <div className="console-field">
                <label>01 / PLAYER ID</label>
                <input
                  value={playerId}
                  onChange={(event) => setPlayerId(event.target.value)}
                  placeholder="Masukkan Player ID"
                />
              </div>
              {!noServerGames.has(selectedGame.id) && (
                <div className="console-field">
                  <label>02 / SERVER OR ZONE ID</label>
                  <input
                    value={serverId}
                    onChange={(event) => setServerId(event.target.value)}
                    placeholder="Masukkan Server / Zone ID"
                  />
                </div>
              )}
              <div className="console-pack-heading">
                <label>03 / SELECT YOUR ITEM</label>
                <small>{selectedGame.currency.toUpperCase()}</small>
              </div>
              <div className="package-grid">
                {selectedGame.packages.map((pack) => (
                  <button
                    key={pack.id}
                    className={selectedPackId === pack.id ? "selected" : ""}
                    onClick={() => setSelectedPackId(pack.id)}
                  >
                    <span>{pack.name}</span>
                    <small>{pack.detail}</small>
                    <b>{money(pack.price)}</b>
                    {pack.popular && <i>POPULAR</i>}
                  </button>
                ))}
              </div>
              <div className="console-total">
                <span>SELECTED ITEM</span>
                <b>{selectedPack.name}</b>
                <strong>{money(selectedPack.price)}</strong>
              </div>
              <button
                className="btn-gold console-checkout"
                onClick={startCheckout}
              >
                CONTINUE TO CHECKOUT <Icon name="arrow" />
              </button>
              <div className="console-disclaimer">
                <Icon name="shield" size={15} /> Simulasi demo. Tidak ada
                pembayaran atau pengiriman item sungguhan.
              </div>
            </aside>
          </div>
          <div className="wide-container related-section">
            <div className="section-heading">
              <div>
                <span className="section-kicker">KEEP EXPLORING</span>
                <h2>
                  Other <em>worlds.</em>
                </h2>
              </div>
              <button
                className="text-arrow"
                onClick={() => navigate("explore")}
              >
                ALL GAMES <Icon name="arrow" />
              </button>
            </div>
            <div className="related-grid">
              {renderCards(
                games.filter((game) => game.id !== selectedGame.id).slice(0, 4),
              )}
            </div>
          </div>
        </section>
      )}

      {page === "guide" && (
        <section className="page-main wide-container">
          <PageBanner
            eyebrow="PLAYER KNOWLEDGE / FIELD MANUAL"
            title={
              <>
                Learn the <em>game.</em>
              </>
            }
            description="Panduan awal untuk memahami kontrol, objektif, mode permainan, dan kebiasaan aman saat bermain."
            background={selectedGame}
            action={
              <button
                className="btn-gold"
                onClick={() => navigate(`game/${selectedGame.id}`)}
              >
                OPEN GAME PROFILE <Icon name="arrow" />
              </button>
            }
          />
          <div className="guide-page-layout">
            <aside className="guide-side">
              <GameImage game={selectedGame} />
              <span className="section-kicker">FIELD MANUAL</span>
              <h2>{selectedGame.name}</h2>
              <p>
                {selectedGame.genre} · {selectedGame.platform}
              </p>
              <button onClick={() => navigate(`download/${selectedGame.id}`)}>
                <Icon name="download" /> Download center <Icon name="arrow" />
              </button>
              <button onClick={() => navigate(`game/${selectedGame.id}`)}>
                <Icon name="game" /> Game information <Icon name="arrow" />
              </button>
            </aside>
            <div className="guide-content">
              <span className="section-kicker">
                HOW TO PLAY / BEGINNER ROUTE
              </span>
              <h2>
                Start with the <em>basics.</em>
              </h2>
              <p className="guide-intro">
                Setiap judul memiliki mekanik yang berbeda. Gunakan langkah
                berikut sebagai checklist umum, kemudian lanjutkan ke tutorial
                resmi di dalam game.
              </p>
              <div className="guide-steps">
                {[
                  {
                    n: "01",
                    title: "Kenali objektif permainan",
                    body: `Pelajari tujuan utama ${selectedGame.short}, mode yang tersedia, dan apa yang menentukan kemenangan atau progres.`,
                  },
                  {
                    n: "02",
                    title: "Atur kontrol dan perangkat",
                    body: "Sesuaikan sensitivitas, layout tombol, kualitas grafis, audio, dan koneksi agar nyaman di perangkatmu.",
                  },
                  {
                    n: "03",
                    title: "Ikuti tutorial awal",
                    body: "Selesaikan tutorial resmi dalam game. Cobalah mode latihan atau mode kasual sebelum masuk pertandingan kompetitif.",
                  },
                  {
                    n: "04",
                    title: "Pahami item dan progres",
                    body: `Pelajari fungsi ${selectedGame.currency}, item, karakter, equipment, atau progression system sebelum menghabiskan resource.`,
                  },
                  {
                    n: "05",
                    title: "Bermain aman dan sportif",
                    body: "Gunakan akun pribadi, aktifkan keamanan yang tersedia, jangan bagikan password/OTP, dan patuhi aturan komunitas.",
                  },
                ].map((step) => (
                  <article className="guide-step" key={step.n}>
                    <span>{step.n}</span>
                    <div>
                      <h3>{step.title}</h3>
                      <p>{step.body}</p>
                    </div>
                    <i>✦</i>
                  </article>
                ))}
              </div>
              <div className="guide-note">
                <Icon name="info" />
                <div>
                  <b>Catatan panduan</b>
                  <p>
                    Ini adalah panduan pengantar umum yang dibuat untuk demo
                    LoketGame, bukan pengganti tutorial, patch notes, atau
                    aturan resmi dari publisher game.
                  </p>
                </div>
              </div>
              <div className="guide-cta">
                <div>
                  <span className="section-kicker">
                    READY FOR THE NEXT STEP?
                  </span>
                  <h3>
                    Prepare your <em>loadout.</em>
                  </h3>
                </div>
                <button
                  className="btn-gold"
                  onClick={() => navigate(`game/${selectedGame.id}`)}
                >
                  OPEN TOP UP <Icon name="arrow" />
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {page === "download" && (
        <section className="page-main wide-container">
          <PageBanner
            eyebrow="INSTALLATION BAY / OFFICIAL CHANNELS"
            title={
              <>
                Download & <em>install.</em>
              </>
            }
            description="Pilih platform, lalu cari halaman distribusi game di toko resmi. Pastikan nama publisher dan kebutuhan perangkat sesuai sebelum mengunduh."
            background={selectedGame}
            action={
              <span className="banner-metric">
                {selectedGame.platform.toUpperCase()}
              </span>
            }
          />
          <div className="download-page-grid">
            <div className="download-game-card">
              <GameImage game={selectedGame} />
              <div>
                <span className="section-kicker">SELECTED GAME</span>
                <h2>{selectedGame.name}</h2>
                <p>{selectedGame.genre}</p>
                <div className="game-tags">
                  <span>{selectedGame.platform}</span>
                  <span>{selectedGame.category}</span>
                </div>
              </div>
              <button
                className="btn-outline-wide"
                onClick={() => navigate(`game/${selectedGame.id}`)}
              >
                GAME INFORMATION <Icon name="arrow" />
              </button>
            </div>
            <div className="download-options">
              <span className="section-kicker">CHOOSE YOUR PLATFORM</span>
              <h2>
                Find the <em>official listing.</em>
              </h2>
              <p>
                Tautan berikut membuka pencarian pada store atau kanal resmi
                platform. Verifikasi nama penerbit sebelum instalasi.
              </p>
              <div className="store-list">
                <StoreLink
                  title="Google Play"
                  subtitle="Android applications"
                  monogram="GP"
                  url={`https://play.google.com/store/search?q=${encodeURIComponent(selectedGame.name)}&c=apps`}
                />
                <StoreLink
                  title="Apple App Store"
                  subtitle="iPhone & iPad"
                  monogram="A"
                  url={`https://apps.apple.com/us/search?term=${encodeURIComponent(selectedGame.name)}`}
                />
                <StoreLink
                  title="Steam Store"
                  subtitle="PC games & software"
                  monogram="S"
                  url={`https://store.steampowered.com/search/?term=${encodeURIComponent(selectedGame.name)}`}
                />
                <StoreLink
                  title="Epic Games Store"
                  subtitle="PC games & launcher"
                  monogram="E"
                  url={`https://store.epicgames.com/browse?q=${encodeURIComponent(selectedGame.name)}`}
                />
                <StoreLink
                  title="Find official publisher"
                  subtitle="Search publisher website"
                  monogram="↗"
                  url={`https://www.google.com/search?q=${encodeURIComponent(selectedGame.name + " official website")}`}
                />
              </div>
              <div className="download-safety">
                <Icon name="shield" />
                <div>
                  <b>Download safety checklist</b>
                  <p>
                    Periksa nama publisher, rating, jumlah unduhan, region,
                    rating usia, izin aplikasi, dan persyaratan perangkat.
                    Hindari file APK atau installer dari sumber tidak dikenal.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {page === "hub" && (
        <section className="page-main wide-container">
          <PageBanner
            eyebrow="LOKETGAME JOURNAL / PLAYER LOUNGE"
            title={
              <>
                The player <em>hub.</em>
              </>
            }
            description="Ruang untuk menemukan game, memahami genre, belajar kebiasaan bermain yang lebih baik, dan menjelajahi dunia digital."
            background={featuredWorlds[4] ?? games[0]}
            action={
              <button
                className="btn-outline-wide"
                onClick={() => navigate("explore")}
              >
                EXPLORE ALL GAMES <Icon name="arrow" />
              </button>
            }
          />
          <div className="hub-feature-grid">
            <article className="hub-feature-main">
              <GameImage game={featuredWorlds[3] ?? games[0]} />
              <div>
                <span className="section-kicker">PLAYER GUIDE / 01</span>
                <h2>How to start a new game world.</h2>
                <p>
                  Kenali genre, tutorial, kontrol, objektif, dan hal penting
                  sebelum masuk ke dunia game baru.
                </p>
                <button
                  className="btn-gold"
                  onClick={() => navigate(`guide/${selectedGame.id}`)}
                >
                  READ BEGINNER GUIDE <Icon name="arrow" />
                </button>
              </div>
            </article>
            <div className="hub-side-stories">
              <article>
                <span className="hub-story-no">01 / ACCOUNT SAFETY</span>
                <h3>Jaga akun dan item digitalmu.</h3>
                <p>
                  Jangan pernah membagikan password atau OTP. Gunakan kanal
                  login resmi dan keamanan tambahan.
                </p>
                <button onClick={() => navigate("help")}>
                  READ SAFETY NOTES <Icon name="arrow" />
                </button>
              </article>
              <article>
                <span className="hub-story-no">02 / SMART TOP UP</span>
                <h3>Periksa data sebelum membeli.</h3>
                <p>
                  Pastikan Player ID, server, region, dan nama paket sesuai
                  dengan tujuan pembelian.
                </p>
                <button onClick={() => navigate("explore")}>
                  EXPLORE TOP UP <Icon name="arrow" />
                </button>
              </article>
              <article>
                <span className="hub-story-no">03 / DOWNLOAD</span>
                <h3>Install dari kanal terpercaya.</h3>
                <p>
                  Gunakan store resmi dan cek publisher sebelum mengunduh file
                  game.
                </p>
                <button onClick={() => navigate(`download/${selectedGame.id}`)}>
                  OPEN DOWNLOAD CENTER <Icon name="arrow" />
                </button>
              </article>
            </div>
          </div>
          <div className="section-heading hub-catalog-title">
            <div>
              <span className="section-kicker">GENRE DISCOVERY</span>
              <h2>
                Explore by <em>genre.</em>
              </h2>
            </div>
          </div>
          <div className="genre-panels">
            {[
              {
                label: "MOBA & Strategy",
                desc: "Teamplay, tactics, and competition",
                game: games.find((g) => g.id === "mobile-legends") ?? games[0],
              },
              {
                label: "Open World RPG",
                desc: "Explore stories and expansive worlds",
                game: games.find((g) => g.id === "genshin-impact") ?? games[0],
              },
              {
                label: "Battle Royale",
                desc: "Survive, adapt, and outplay",
                game: games.find((g) => g.id === "pubg-mobile") ?? games[0],
              },
              {
                label: "Tactical FPS",
                desc: "Precision, roles, and team strategy",
                game: games.find((g) => g.id === "valorant") ?? games[0],
              },
            ].map((item) => (
              <button key={item.label} onClick={() => openGame(item.game)}>
                <GameImage game={item.game} />
                <span>
                  <b>{item.label}</b>
                  <small>{item.desc}</small>
                  <i>
                    DISCOVER <Icon name="arrow" />
                  </i>
                </span>
              </button>
            ))}
          </div>
        </section>
      )}

      {page === "promos" && (
        <section className="page-main wide-container">
          <PageBanner
            eyebrow="EVENTS / LIMITED DROPS"
            title={
              <>
                Event & <em>special drops.</em>
              </>
            }
            description="Jelajahi contoh kode promo dan event visual. Semua penawaran di halaman demo ini tidak berlaku untuk transaksi sungguhan."
            background={featuredWorlds[1] ?? games[1]}
            action={<span className="banner-metric">DEMO EVENT ZONE</span>}
          />
          <div className="promo-grid">
            {promos.map((promo, index) => (
              <article
                className={`promo-card promo-${promo.tone}`}
                key={promo.id}
              >
                <div className="promo-art">
                  <img src={promo.image} alt="" />
                  <span>EVENT 0{index + 1}</span>
                  <b>
                    {promo.discount === 10 || promo.discount === 5
                      ? `${promo.discount}% OFF`
                      : "BONUS DROP"}
                  </b>
                </div>
                <div className="promo-content">
                  <span className="section-kicker">{promo.expiry}</span>
                  <h2>{promo.title}</h2>
                  <p>{promo.subtitle}</p>
                  <div className="promo-code">
                    <span>
                      <small>PROMO CODE</small>
                      <b>{promo.code}</b>
                    </span>
                    <button
                      onClick={() => {
                        setCoupon(promo.code);
                        copyValue(promo.code);
                      }}
                    >
                      COPY <Icon name="copy" />
                    </button>
                  </div>
                  <button
                    className="promo-apply"
                    onClick={() => navigate("explore")}
                  >
                    CHOOSE A GAME <Icon name="arrow" />
                  </button>
                </div>
              </article>
            ))}
          </div>
          <div className="promo-note">
            <Icon name="info" /> Kode promo dan diskon hanya berfungsi untuk
            perhitungan simulasi di demo lokal.
          </div>
        </section>
      )}

      {page === "checkout" && (
        <section className="page-main wide-container">
          <div className="section-page-heading">
            <span className="section-kicker">FINAL MISSION CHECKPOINT</span>
            <h1>
              Confirm your <em>purchase.</em>
            </h1>
            <p>
              Periksa data game, email, dan metode pembayaran sebelum membuat
              invoice demo.
            </p>
          </div>
          <div className="checkout-layout">
            <div className="checkout-main">
              <div className="checkout-card">
                <div className="checkout-card-heading">
                  <span>01</span>
                  <div>
                    <h2>Player information</h2>
                    <p>Pastikan identitas akun game sesuai.</p>
                  </div>
                </div>
                <div className="checkout-game-summary">
                  <GameImage game={selectedGame} />
                  <div>
                    <b>{selectedGame.name}</b>
                    <small>
                      {selectedPack.name} · {selectedGame.currency}
                    </small>
                    <small>{selectedGame.platform}</small>
                  </div>
                  <button onClick={() => navigate(`game/${selectedGame.id}`)}>
                    EDIT
                  </button>
                </div>
                <div className="form-grid">
                  <label>
                    PLAYER ID
                    <input
                      value={playerId}
                      onChange={(event) => setPlayerId(event.target.value)}
                      placeholder="Masukkan Player ID"
                    />
                  </label>
                  {!noServerGames.has(selectedGame.id) && (
                    <label>
                      SERVER / ZONE ID
                      <input
                        value={serverId}
                        onChange={(event) => setServerId(event.target.value)}
                        placeholder="Masukkan Server ID"
                      />
                    </label>
                  )}
                  <label className="span-two">
                    EMAIL FOR INVOICE
                    <input
                      type="email"
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      placeholder="nama@email.com"
                    />
                  </label>
                </div>
              </div>
              <div className="checkout-card">
                <div className="checkout-card-heading">
                  <span>02</span>
                  <div>
                    <h2>Payment selection</h2>
                    <p>Metode pembayaran hanya simulasi tampilan.</p>
                  </div>
                </div>
                <div className="payment-grid">
                  {paymentMethods.map((method, index) => (
                    <button
                      key={method}
                      className={payment === method ? "selected" : ""}
                      onClick={() => setPayment(method)}
                    >
                      <i>{["QR", "D", "G", "VA", "SP", "R"][index]}</i>
                      <b>{method}</b>
                      <span>{payment === method ? "SELECTED" : "CHOOSE"}</span>
                    </button>
                  ))}
                </div>
              </div>
              <div className="checkout-card">
                <div className="checkout-card-heading">
                  <span>03</span>
                  <div>
                    <h2>Promo code</h2>
                    <p>Masukkan salah satu kode promo demo.</p>
                  </div>
                </div>
                <div className="coupon-row">
                  <input
                    value={coupon}
                    onChange={(event) => setCoupon(event.target.value)}
                    placeholder="Contoh: GAMER10"
                  />
                  <button onClick={applyCoupon}>APPLY CODE</button>
                </div>
                {couponMessage && (
                  <small
                    className={`coupon-message ${appliedCoupon ? "good" : ""}`}
                  >
                    {couponMessage}
                  </small>
                )}
              </div>
            </div>
            <aside className="checkout-summary">
              <span className="section-kicker">ORDER SUMMARY</span>
              <h2>
                Mission <em>receipt.</em>
              </h2>
              <div className="summary-game">
                <GameImage game={selectedGame} />
                <div>
                  <b>{selectedGame.short}</b>
                  <small>{selectedPack.name}</small>
                </div>
              </div>
              <div className="summary-line">
                <span>Item price</span>
                <b>{money(selectedPack.price)}</b>
              </div>
              <div className="summary-line">
                <span>Discount</span>
                <b>{discountValue ? `− ${money(discountValue)}` : money(0)}</b>
              </div>
              <div className="summary-line">
                <span>Demo service fee</span>
                <b>{money(1000)}</b>
              </div>
              <div className="summary-grand">
                <span>TOTAL</span>
                <strong>{money(total)}</strong>
              </div>
              <button className="btn-gold full-button" onClick={createOrder}>
                CREATE DEMO INVOICE <Icon name="arrow" />
              </button>
              <p className="summary-note">
                <Icon name="shield" /> No real payment will be processed.
              </p>
            </aside>
          </div>
        </section>
      )}

      {page === "track" && (
        <section className="page-main wide-container">
          <PageBanner
            eyebrow="ORDER INTELLIGENCE / TRACKING"
            title={
              <>
                Track your <em>mission.</em>
              </>
            }
            description="Masukkan nomor invoice untuk melihat status pesanan demo yang tersimpan di browser ini."
            background={featuredWorlds[5] ?? games[5]}
            action={<span className="banner-metric">LOCAL DEMO TRACKER</span>}
          />
          <div className="track-layout">
            <div className="track-search-card">
              <span className="section-kicker">ORDER LOOKUP</span>
              <h2>
                Find your <em>receipt.</em>
              </h2>
              <label>
                ORDER ID
                <input
                  value={trackInput}
                  onChange={(event) =>
                    setTrackInput(event.target.value.toUpperCase())
                  }
                  placeholder="Masukkan nomor invoice"
                />
              </label>
              <button
                className="btn-gold full-button"
                onClick={() => {
                  setActiveOrderId(trackInput.trim().toUpperCase());
                  if (
                    !orders.some(
                      (order) => order.id === trackInput.trim().toUpperCase(),
                    )
                  )
                    setToast("Invoice tidak ditemukan pada browser ini.");
                }}
              >
                SEARCH ORDER <Icon name="search" />
              </button>
            </div>
            <div className="track-result">
              {activeOrder ? (
                <>
                  <div className="track-result-head">
                    <span className="section-kicker">ORDER DETAILS</span>
                    <Status value={activeOrder.status} />
                  </div>
                  <h2>{activeOrder.id}</h2>
                  <div className="track-game-row">
                    <img src={activeOrder.gameImage} alt="" />
                    <div>
                      <b>{activeOrder.gameName}</b>
                      <small>{activeOrder.packageName}</small>
                    </div>
                    <strong>{money(activeOrder.total)}</strong>
                  </div>
                  <div className="track-facts">
                    <span>
                      PLAYER ID <b>{activeOrder.playerId}</b>
                    </span>
                    <span>
                      PAYMENT <b>{activeOrder.payment}</b>
                    </span>
                    <span>
                      CREATED{" "}
                      <b>
                        {new Date(activeOrder.createdAt).toLocaleString(
                          "id-ID",
                        )}
                      </b>
                    </span>
                  </div>
                  <div className="timeline">
                    {[
                      "Menunggu Pembayaran",
                      "Dibayar",
                      "Diproses",
                      "Sukses",
                    ].map((status, index) => (
                      <div
                        className={`${orderStatuses.indexOf(activeOrder.status) >= index ? "complete" : ""} ${activeOrder.status === "Dibatalkan" ? "cancelled" : ""}`}
                        key={status}
                      >
                        <i />
                        <span>
                          <b>{status}</b>
                          <small>
                            {
                              [
                                "Invoice dibuat",
                                "Pembayaran dikonfirmasi (simulasi)",
                                "Pesanan diproses (simulasi)",
                                "Status sukses (simulasi)",
                              ][index]
                            }
                          </small>
                        </span>
                      </div>
                    ))}
                  </div>
                </>
              ) : (
                <div className="track-empty">
                  <Icon name="receipt" size={35} />
                  <b>Awaiting order lookup</b>
                  <p>Invoice dari checkout demo akan muncul di sini.</p>
                  <small>DATA TIDAK TERHUBUNG ANTAR BROWSER / PERANGKAT</small>
                </div>
              )}
            </div>
          </div>
          <div className="recent-orders-panel">
            <div className="section-heading">
              <div>
                <span className="section-kicker">LOCAL HISTORY</span>
                <h2>
                  Recent <em>orders.</em>
                </h2>
              </div>
            </div>
            {orders.length ? (
              orders.slice(0, 6).map((order) => (
                <button
                  className="recent-order-row"
                  key={order.id}
                  onClick={() => {
                    setTrackInput(order.id);
                    setActiveOrderId(order.id);
                  }}
                >
                  <div>
                    <b>{order.id}</b>
                    <small>
                      {order.gameName} · {order.packageName}
                    </small>
                  </div>
                  <Status value={order.status} />
                  <strong>{money(order.total)}</strong>
                </button>
              ))
            ) : (
              <p className="empty-inline">
                Belum ada invoice pada browser ini.
              </p>
            )}
          </div>
        </section>
      )}

      {page === "help" && (
        <section className="page-main wide-container">
          <PageBanner
            eyebrow="PLAYER SUPPORT / HELP DESK"
            title={
              <>
                Need a <em>hand?</em>
              </>
            }
            description="Temukan jawaban untuk top-up demo, invoice, keamanan akun, dan penggunaan direktori LoketGame."
            background={featuredWorlds[0] ?? games[0]}
            action={<span className="banner-metric">PLAYER SUPPORT</span>}
          />
          <div className="help-layout">
            <div className="help-contact">
              <span className="support-symbol">
                <Icon name="help" size={32} />
              </span>
              <span className="section-kicker">SUPPORT CENTER</span>
              <h2>
                We're here for <em>players.</em>
              </h2>
              <p>
                Ini merupakan pusat bantuan pada versi demo. Kontak di bawah
                hanya placeholder, bukan saluran support aktif.
              </p>
              <div>
                <Icon name="mail" /> support@loketgame.demo
              </div>
              <div>
                <Icon name="clock" /> Support info / demo only
              </div>
              <button
                className="btn-outline-wide"
                onClick={() =>
                  setToast("Kontak support belum dikonfigurasi pada demo.")
                }
              >
                CONTACT SUPPORT <Icon name="arrow" />
              </button>
            </div>
            <div className="faq-panel">
              <span className="section-kicker">FREQUENTLY ASKED QUESTIONS</span>
              <h2>
                Quick <em>answers.</em>
              </h2>
              {[
                {
                  q: "Apakah pembayaran di website ini sungguhan?",
                  a: "Tidak. Website ini merupakan demo frontend. Tidak ada QRIS, e-wallet, transfer, atau pembayaran nyata yang diproses.",
                },
                {
                  q: "Bagaimana cara top-up?",
                  a: "Pilih game, masukkan Player ID dan Server ID jika dibutuhkan, pilih paket, lanjut ke checkout, lalu buat invoice demo.",
                },
                {
                  q: "Bagaimana cara mengetahui status pesanan?",
                  a: "Gunakan menu Cek Pesanan dan masukkan nomor invoice. Data tersimpan di LocalStorage browser yang sama.",
                },
                {
                  q: "Bagaimana cara download game?",
                  a: "Buka halaman game lalu pilih Download. Halaman tersebut menyediakan tautan pencarian di store platform. Periksa publisher sebelum instalasi.",
                },
                {
                  q: "Apakah LoketGame menyimpan password akun?",
                  a: "Tidak. Demo ini hanya meminta Player ID dan Server ID sebagai simulasi. Jangan pernah memberikan password atau OTP.",
                },
              ].map((item, index) => (
                <details key={item.q}>
                  <summary>
                    <span>
                      <i>0{index + 1}</i>
                      {item.q}
                    </span>
                    <b>+</b>
                  </summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}

      {page === "admin" && (
        <section className="page-main wide-container admin-page">
          <PageBanner
            eyebrow="ADMINISTRATION / LOCAL DEMO"
            title={
              <>
                Control <em>room.</em>
              </>
            }
            description="Dashboard lokal untuk meninjau invoice, aktivitas transaksi demo, dan visibilitas katalog."
            background={featuredWorlds[7] ?? games[0]}
            action={<span className="banner-metric">NO AUTH / DEMO MODE</span>}
          />
          <div className="admin-toolbar">
            {["overview", "orders", "games", "settings"].map((tab) => (
              <button
                key={tab}
                className={adminTab === tab ? "active" : ""}
                onClick={() => setAdminTab(tab)}
              >
                {tab.toUpperCase()}
              </button>
            ))}
          </div>
          {adminTab === "overview" && (
            <>
              <div className="admin-kpis">
                <div>
                  <small>TOTAL ORDERS</small>
                  <b>{orders.length}</b>
                </div>
                <div>
                  <small>SIMULATED REVENUE</small>
                  <b>
                    {money(
                      orders
                        .filter((order) => order.status === "Sukses")
                        .reduce((sum, order) => sum + order.total, 0),
                    )}
                  </b>
                </div>
                <div>
                  <small>PENDING ORDERS</small>
                  <b>
                    {
                      orders.filter(
                        (order) => order.status === "Menunggu Pembayaran",
                      ).length
                    }
                  </b>
                </div>
                <div>
                  <small>VISIBLE GAMES</small>
                  <b>
                    {visibleGames.length} / {games.length}
                  </b>
                </div>
              </div>
              <div className="admin-panel">
                <div className="section-heading">
                  <div>
                    <span className="section-kicker">LOCAL DATA</span>
                    <h2>
                      Recent <em>orders.</em>
                    </h2>
                  </div>
                  <button className="btn-outline-wide" onClick={downloadOrders}>
                    EXPORT JSON <Icon name="download" />
                  </button>
                </div>
                <OrderTable
                  orders={orders.slice(0, 10)}
                  onStatus={updateOrder}
                />
              </div>
            </>
          )}
          {adminTab === "orders" && (
            <div className="admin-panel">
              <div className="admin-panel-title">
                <h2>All transactions</h2>
                <label>
                  <Icon name="search" />
                  <input
                    value={adminQuery}
                    onChange={(event) => setAdminQuery(event.target.value)}
                    placeholder="Cari invoice atau game"
                  />
                </label>
              </div>
              <OrderTable
                orders={orders.filter((order) =>
                  `${order.id} ${order.gameName} ${order.playerId}`
                    .toLowerCase()
                    .includes(adminQuery.toLowerCase()),
                )}
                onStatus={updateOrder}
              />
            </div>
          )}
          {adminTab === "games" && (
            <div className="admin-game-list">
              {games.map((game) => (
                <div key={game.id}>
                  <img src={game.image} alt="" />
                  <span>
                    <b>{game.name}</b>
                    <small>
                      {game.category} · {game.packages.length} packages
                    </small>
                  </span>
                  <label>
                    <input
                      type="checkbox"
                      checked={gameEnabled[game.id] !== false}
                      onChange={(event) =>
                        setGameEnabled((current) => ({
                          ...current,
                          [game.id]: event.target.checked,
                        }))
                      }
                    />{" "}
                    Visible
                  </label>
                </div>
              ))}
            </div>
          )}
          {adminTab === "settings" && (
            <div className="admin-panel">
              <span className="section-kicker">DEMO CONFIGURATION</span>
              <h2>
                Local browser <em>storage.</em>
              </h2>
              <p>
                Pesanan, favorit, dan visibilitas katalog disimpan pada
                LocalStorage. Panel ini tidak memakai login dan tidak boleh
                dipakai sebagai admin produksi.
              </p>
              <button
                className="btn-danger"
                onClick={() => {
                  if (
                    confirm("Reset orders, favorites, and catalog preferences?")
                  ) {
                    setOrders([]);
                    setFavorites([]);
                    setGameEnabled({});
                    setToast("Local demo data reset.");
                  }
                }}
              >
                RESET ALL DEMO DATA
              </button>
            </div>
          )}
        </section>
      )}

      {page === "about" && (
        <section className="page-main wide-container">
          <PageBanner
            eyebrow="ABOUT THE UNIVERSE"
            title={
              <>
                More than a <em>top-up.</em>
              </>
            }
            description="LoketGame dirancang sebagai portal gaming: tempat menemukan game, membaca informasi, mempelajari dasar permainan, dan menjelajahi opsi top-up dalam satu pengalaman."
            background={featuredWorlds[0] ?? games[0]}
            action={
              <button className="btn-gold" onClick={() => navigate("explore")}>
                EXPLORE WORLDS <Icon name="arrow" />
              </button>
            }
          />
          <div className="about-page-grid">
            <div>
              <span className="section-kicker">OUR CONCEPT</span>
              <h2>
                A portal built for <em>players.</em>
              </h2>
              <p>
                LoketGame menggabungkan direktori game, artikel pengantar,
                panduan download, dan simulasi top-up. Kami ingin pengalaman
                menemukan informasi dan kebutuhan game terasa lebih dekat dengan
                dunia permainan itu sendiri.
              </p>
            </div>
            <div className="about-value-grid">
              <article>
                <Icon name="game" />
                <b>Discover</b>
                <p>Jelajahi game berdasarkan judul, genre, dan platform.</p>
              </article>
              <article>
                <Icon name="book" />
                <b>Learn</b>
                <p>Baca panduan pengantar dan informasi game.</p>
              </article>
              <article>
                <Icon name="download" />
                <b>Install</b>
                <p>Temukan kanal download platform yang relevan.</p>
              </article>
              <article>
                <Icon name="shield" />
                <b>Play safe</b>
                <p>Utamakan keamanan akun dan informasi transparan.</p>
              </article>
            </div>
          </div>
        </section>
      )}

      <footer className="site-footer">
        <div className="wide-container footer-main">
          <div className="footer-brand">
            <Brand onClick={() => navigate("home")} />
            <p>
              Your trusted gaming portal. Explore worlds, learn the game, and
              prepare your next adventure.
            </p>
            <span className="footer-demo-label">CONCEPT / DEMO EXPERIENCE</span>
          </div>
          <div className="footer-col">
            <b>EXPLORE</b>
            <button onClick={() => navigate("explore")}>Game worlds</button>
            <button onClick={() => navigate("hub")}>Player hub</button>
            <button onClick={() => navigate("promos")}>Events & promo</button>
            <button onClick={() => navigate("about")}>About LoketGame</button>
          </div>
          <div className="footer-col">
            <b>PLAYER RESOURCES</b>
            <button onClick={() => navigate(`guide/${selectedGame.id}`)}>
              How to play
            </button>
            <button onClick={() => navigate(`download/${selectedGame.id}`)}>
              Download center
            </button>
            <button onClick={() => navigate("track")}>Order tracker</button>
            <button onClick={() => navigate("help")}>Help center</button>
          </div>
          <div className="footer-col footer-disclaimer">
            <b>DEMO INFORMATION</b>
            <p>
              Semua harga, promo, checkout, dan status pesanan pada versi ini
              adalah simulasi lokal. Artwork dan merek game merupakan milik
              publisher masing-masing.
            </p>
            <button onClick={() => navigate("admin")}>
              Open demo control room <Icon name="arrow" />
            </button>
          </div>
        </div>
        <div className="wide-container footer-bottom">
          <span>© 2026 LOKETGAME / GAMEVERSE</span>
          <span>Made for the player inside you ✦</span>
          <span>NO REAL PAYMENTS / NO DATABASE</span>
        </div>
      </footer>
      {toast && (
        <div className="toast">
          <span>✦</span>
          {toast}
          <button onClick={() => setToast("")}>
            <Icon name="close" size={14} />
          </button>
        </div>
      )}
    </main>
  );
}

function PageBanner({
  eyebrow,
  title,
  description,
  background,
  action,
}: {
  eyebrow: string;
  title: ReactNode;
  description: string;
  background: Game;
  action?: ReactNode;
}) {
  return (
    <div
      className="page-banner"
      style={{ "--world-accent": background.accent } as CSSProperties}
    >
      <GameImage game={background} eager className="page-banner-image" />
      <div className="page-banner-overlay" />
      <div className="page-banner-content">
        <span className="section-kicker">{eyebrow}</span>
        <h1>{title}</h1>
        <p>{description}</p>
        <div className="page-banner-action">{action}</div>
      </div>
      <div className="page-banner-stamp">
        <img src="/brand/loketgame-mark.png" alt="" />
        <span>
          LOKETGAME
          <br />
          WORLD ACCESS
        </span>
      </div>
    </div>
  );
}

function StoreLink({
  title,
  subtitle,
  monogram,
  url,
}: {
  title: string;
  subtitle: string;
  monogram: string;
  url: string;
}) {
  return (
    <a className="store-link" href={url} target="_blank" rel="noreferrer">
      <span>{monogram}</span>
      <div>
        <b>{title}</b>
        <small>{subtitle}</small>
      </div>
      <Icon name="arrow" />
    </a>
  );
}

function OrderTable({
  orders,
  onStatus,
}: {
  orders: Order[];
  onStatus: (id: string, status: OrderStatus) => void;
}) {
  if (!orders.length)
    return (
      <div className="admin-empty">
        <Icon name="receipt" size={27} />
        <b>No local orders yet</b>
        <small>Buat checkout demo untuk melihat invoice di sini.</small>
      </div>
    );
  return (
    <div className="order-table-wrap">
      <table>
        <thead>
          <tr>
            <th>ORDER</th>
            <th>GAME / PACKAGE</th>
            <th>PLAYER ID</th>
            <th>TOTAL</th>
            <th>STATUS</th>
            <th>UPDATE</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order.id}>
              <td>
                <b>{order.id}</b>
                <small>
                  {new Date(order.createdAt).toLocaleString("id-ID")}
                </small>
              </td>
              <td>
                <b>{order.gameName}</b>
                <small>{order.packageName}</small>
              </td>
              <td>{order.playerId}</td>
              <td>
                <b>{money(order.total)}</b>
              </td>
              <td>
                <Status value={order.status} />
              </td>
              <td>
                <select
                  value={order.status}
                  onChange={(event) =>
                    onStatus(order.id, event.target.value as OrderStatus)
                  }
                >
                  {orderStatuses.map((status) => (
                    <option key={status}>{status}</option>
                  ))}
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
