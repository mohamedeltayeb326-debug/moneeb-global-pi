"use client";

export default function Home() {
  const prices = [
    { name: "سمسم أبيض", price: "___", emoji: "🌱", key: "white-sesame" },
    { name: "سمسم أحمر", price: "___", emoji: "🟤", key: "red-sesame" },
    { name: "صمغ عربي", price: "___", emoji: "🌳", key: "gum-arabic" },
    { name: "كركدي", price: "___", emoji: "🌺", key: "hibiscus" },
    { name: "فول سوداني", price: "___", emoji: "🥜", key: "peanuts" },
  ];

  const crops = [
    { name: "سمسم أبيض", desc: "سمسم سوداني فاخر عالي الجودة للتصدير", key: "white-sesame", emoji: "🌱" },
    { name: "سمسم أحمر", desc: "سمسم أحمر طبيعي بجودة ممتازة", key: "red-sesame", emoji: "🟤" },
    { name: "صمغ عربي", desc: "أجود أنواع الصمغ العربي من السودان", key: "gum-arabic", emoji: "🌳" },
    { name: "كركدي", desc: "كركدي سوداني أحمر طبيعي 100%", key: "hibiscus", emoji: "🌺" },
    { name: "فول سوداني", desc: "فول سوداني ممتاز للتصنيع والتصدير", key: "peanuts", emoji: "🥜" },
    { name: "تبلدي / قنقليز", desc: "مسحوق التبلدي الطبيعي الغني بالفيتامينات", key: "baobab", emoji: "🍈" },
    { name: "عدسية / لوبيا", desc: "عدسية سودانية عالية الجودة", key: "adasia", emoji: "🫘" },
    { name: "سنا مكي", desc: "سنا مكي طبيعي للتصدير", key: "senna", emoji: "🌿" },
    { name: "ليمون مجفف", desc: "ليمون مجفف طبيعي", key: "dried-lemon", emoji: "🍋" },
  ];

  return (
    <div style={{ fontFamily: "sans-serif", direction: "rtl", background: "#fbfdfb", color: "#1a1a1a" }}>

      {/* شريط الأسعار - ثابت فوق */}
      <div style={{ background: "#0f3d1e", color: "#fff", overflow: "hidden", padding: "9px 0", position: "sticky", top: 0, zIndex: 50 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, paddingRight: 16 }}>
          <span style={{ background: "#ffeb3b", color: "#0f3d1e", padding: "5px