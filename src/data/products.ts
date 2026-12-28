import { Product } from '@/types';

export const products: Product[] = [
  {
    id: 1,
    name: "F2 Pygmy",
    description: "هندپن دستی وندا در گام F2 Pygmy.",
    gallery: ["/handpan-images/1/1.1.webp", "/handpan-images/1/1.2.webp", "/handpan-images/1/1.3.webp", "/handpan-images/1/1.4.webp"],
    images: {
      front: "/handpan-images/1/1.1.webp",
      side: "/handpan-images/1/1.2.webp",
      back: "/handpan-images/1/1.3.webp",
      sideView: "/handpan-images/1/1.4.webp"
    },
    price: 280000000,
    inStock: true,
    features: ["گام F2 Pygmy"]
  },
  {
    id: 2,
    name: "E2 Samuk",
    description: "هندپن دستی وندا در گام E2 Samuk. قیمت ثبت‌شده نیازمند بررسی نهایی است.",
    gallery: ["/handpan-images/2/2.1.webp", "/handpan-images/2/2.2.webp", "/handpan-images/2/2.3.webp"],
    images: {
      front: "/handpan-images/2/2.1.webp",
      side: "/handpan-images/2/2.2.webp",
      back: "/handpan-images/2/2.3.webp",
      sideView: "/handpan-images/2/2.3.webp"
    },
    price: 340000000,
    inStock: true,
    features: ["گام E2 Samuk", "قیمت احتمالی جایگزین: ۳۲۰ میلیون تومان"]
  },
  {
    id: 4,
    name: "G2 Romanian Hijaz",
    description: "هندپن دستی وندا در گام G2 Romanian Hijaz.",
    gallery: ["/handpan-images/4/4.1.webp", "/handpan-images/4/4.2.webp", "/handpan-images/4/4.3.webp", "/handpan-images/4/4.4.webp"],
    images: { front: "/handpan-images/4/4.1.webp", side: "/handpan-images/4/4.2.webp", back: "/handpan-images/4/4.3.webp", sideView: "/handpan-images/4/4.4.webp" },
    price: 280000000,
    inStock: true,
    features: ["گام G2 Romanian Hijaz"]
  },
  { id: 8, name: "E3 Amara", description: "هندپن E3 Amara با ۲۰ نت.", gallery: ["/handpan-images/8/8.1.webp", "/handpan-images/8/8.2.webp", "/handpan-images/8/8.3.webp", "/handpan-images/8/8.4.webp"], images: { front: "/handpan-images/8/8.1.webp", side: "/handpan-images/8/8.2.webp", back: "/handpan-images/8/8.3.webp", sideView: "/handpan-images/8/8.4.webp" }, price: 250000000, inStock: true, features: ["گام E3 Amara", "۲۰ نت"] },
  { id: 9, name: "Aegean Bb2", description: "هندپن Aegean Bb2 با ۱۴ نت.", gallery: ["/handpan-images/9/9.1.webp", "/handpan-images/9/9.2.webp", "/handpan-images/9/9.3.webp", "/handpan-images/9/9.4.webp"], images: { front: "/handpan-images/9/9.1.webp", side: "/handpan-images/9/9.2.webp", back: "/handpan-images/9/9.3.webp", sideView: "/handpan-images/9/9.4.webp" }, price: 160000000, inStock: true, features: ["گام Aegean Bb2", "۱۴ نت"] },
  { id: 12, name: "F3 Integral", description: "هندپن F3 Integral سرمه‌ای با ۱۹ نت.", gallery: ["/handpan-images/12/12.1.webp", "/handpan-images/12/12.2.webp", "/handpan-images/12/12.3.webp", "/handpan-images/12/12.4.webp"], images: { front: "/handpan-images/12/12.1.webp", side: "/handpan-images/12/12.2.webp", back: "/handpan-images/12/12.3.webp", sideView: "/handpan-images/12/12.4.webp" }, price: 240000000, inStock: true, features: ["گام F3 Integral", "۱۹ نت", "رنگ سرمه‌ای"] },
  { id: 13, name: "D3 Hijaz", description: "هندپن استیل D3 Hijaz با ۲۲ نت.", gallery: ["/handpan-images/13/13.1.webp", "/handpan-images/13/13.2.webp", "/handpan-images/13/13.3.webp", "/handpan-images/13/13.4.webp"], images: { front: "/handpan-images/13/13.1.webp", side: "/handpan-images/13/13.2.webp", back: "/handpan-images/13/13.3.webp", sideView: "/handpan-images/13/13.4.webp" }, price: 340000000, inStock: true, features: ["گام D3 Hijaz", "۲۲ نت", "استیل"] },
  { id: 14, name: "D Kurd", description: "هندپن D Kurd مشکی با ۹ نت.", gallery: ["/handpan-images/14/14.1.webp", "/handpan-images/14/14.2.webp", "/handpan-images/14/14.3.webp", "/handpan-images/14/14.4.webp"], images: { front: "/handpan-images/14/14.1.webp", side: "/handpan-images/14/14.2.webp", back: "/handpan-images/14/14.3.webp", sideView: "/handpan-images/14/14.4.webp" }, price: 95000000, inStock: true, features: ["گام D Kurd", "۹ نت", "رنگ مشکی"] },
  { id: 15, name: "Low Pygmy", description: "هندپن Low Pygmy امبر، ساز قدیمی متعلق به سال ۲۰۲۱.", gallery: ["/handpan-images/15/15.1.webp", "/handpan-images/15/15.2.webp", "/handpan-images/15/15.3.webp"], images: { front: "/handpan-images/15/15.1.webp", side: "/handpan-images/15/15.2.webp", back: "/handpan-images/15/15.3.webp", sideView: "/handpan-images/15/15.3.webp" }, price: 160000000, inStock: true, features: ["گام Low Pygmy", "رنگ امبر", "ساخته‌شده در ۲۰۲۱"] },
  { id: 16, name: "D Kurd", description: "هندپن استیل D Kurd با ۹ نت.", gallery: ["/handpan-images/16/16.1.webp", "/handpan-images/16/16.2.webp", "/handpan-images/16/16.3.webp"], images: { front: "/handpan-images/16/16.1.webp", side: "/handpan-images/16/16.2.webp", back: "/handpan-images/16/16.3.webp", sideView: "/handpan-images/16/16.3.webp" }, price: 95000000, inStock: true, features: ["گام D Kurd", "۹ نت", "استیل"] },
  { id: 17, name: "Onoleo", description: "هندپن استیل Onoleo با ۱۸ نت.", gallery: ["/handpan-images/17/17.1.webp", "/handpan-images/17/17.2.webp", "/handpan-images/17/17.3.webp", "/handpan-images/17/17.4.webp"], images: { front: "/handpan-images/17/17.1.webp", side: "/handpan-images/17/17.2.webp", back: "/handpan-images/17/17.3.webp", sideView: "/handpan-images/17/17.4.webp" }, price: 280000000, inStock: true, features: ["گام Onoleo", "۱۸ نت", "استیل"] },
  { id: 19, name: "Aegean Bb2", description: "هندپن امبر Aegean Bb2 با ۱۴ نت.", gallery: ["/handpan-images/19/19.1.webp", "/handpan-images/19/19.2.webp", "/handpan-images/19/19.3.webp", "/handpan-images/19/19.4.webp"], images: { front: "/handpan-images/19/19.1.webp", side: "/handpan-images/19/19.2.webp", back: "/handpan-images/19/19.3.webp", sideView: "/handpan-images/19/19.4.webp" }, price: 160000000, inStock: true, features: ["گام Aegean Bb2", "۱۴ نت", "رنگ امبر"] },
  { id: 20, name: "وندو", description: "هندپن استیل وندو با ۱۸ نت.", gallery: ["/handpan-images/20/20.1.webp", "/handpan-images/20/20.2.webp", "/handpan-images/20/20.3.webp", "/handpan-images/20/20.4.webp"], images: { front: "/handpan-images/20/20.1.webp", side: "/handpan-images/20/20.2.webp", back: "/handpan-images/20/20.3.webp", sideView: "/handpan-images/20/20.4.webp" }, price: 210000000, inStock: true, features: ["مدل وندو", "۱۸ نت", "استیل"] },
  { id: 21, name: "سه‌باس", description: "هندپن سه‌باس امبر.", gallery: ["/handpan-images/21/21.1.webp", "/handpan-images/21/21.2.webp", "/handpan-images/21/21.3.webp"], images: { front: "/handpan-images/21/21.1.webp", side: "/handpan-images/21/21.2.webp", back: "/handpan-images/21/21.3.webp", sideView: "/handpan-images/21/21.3.webp" }, price: 110000000, inStock: true, features: ["سه‌باس", "رنگ امبر"] }
];

