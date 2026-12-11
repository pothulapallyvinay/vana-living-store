// src/pages/api/cart/price.ts
// Server-side Cart Pricing Engine
import type { APIRoute } from 'astro';
import { getDB } from '../../../lib/db';
import { priceCart } from '../../../lib/pricing';

export const POST: APIRoute = async ({ request, locals }) => {
  try {
    const body = await request.json();
    const lines = Array.isArray(body?.lines)
      ? body.lines
      : Array.isArray(body?.items)
      ? body.items
      : [];
    const couponCode = typeof body?.coupon_code === 'string' ? body.coupon_code.trim().toUpperCase() : undefined;

    const env = (locals as any).runtime?.env || (process.env as any);
    if (!env?.DB) {
      const fallbackCatalog: Record<number, { name: string; image: string; price: number }> = {
        1: { name: '3D Layered Wooden Circular Mandala Wall Art with Backlit LED Glow', image: '/media/products/P01/1.svg', price: 499900 },
        2: { name: 'Framed 3D Multi-Layered Wooden Abstract Three Faces Wall Art', image: '/media/products/P02/4.svg', price: 349900 },
        3: { name: '3D Multi-Layered Wooden Woman Profile Silhouette Wall Art Plaque', image: '/media/products/P03/7.svg', price: 299900 },
        4: { name: 'Geometric Cutout Wooden Artichoke Pendant Lamp Shade', image: '/media/products/P04/10.svg', price: 649900 },
        5: { name: 'Curved Slat Wooden Lantern Table Lamp Trio', image: '/media/products/P05/13.svg', price: 449900 },
        6: { name: 'Framed 3D Multi-Layered Wooden Filigree Floral Mandala Wall Art', image: '/media/products/P06/16.svg', price: 399900 },
        7: { name: 'Framed 3D Multi-Layered Wooden Peacock Wall Art', image: '/media/products/P07/18.svg', price: 549900 },
        8: { name: 'Framed 3D Multi-Layered Wooden Tiger Eyes Wall Art Plaque', image: '/media/products/P08/21.svg', price: 429900 },
        9: { name: '3D Multi-Layered Wooden Semi-Circular Peacock Tail Fan Wall Art', image: '/media/products/P09/23.svg', price: 599900 },
        10: { name: 'Semi-Circular 3D Multi-Layered Wooden Mandala Wall Art Headboard', image: '/media/products/P10/26.svg', price: 799900 },
        11: { name: 'Full Circular 3D Multi-Layered Wooden Mandala Wall Art', image: '/media/products/P11/28.svg', price: 449900 },
        12: { name: '3D Multi-Layered Wooden Tree of Life Circular Wall Art', image: '/media/products/P12/29.svg', price: 479900 },
        13: { name: '3D Multi-Layered Wooden Lotus Flower Mandala Circular Wall Art', image: '/media/products/P13/32.svg', price: 399900 },
        14: { name: 'Scandinavian Wooden Pinecone Pendant Lamp Shade - Natural Birch Finish', image: '/media/products/P14/35.svg', price: 599900 },
        15: { name: 'Scandinavian Wooden Pinecone Standing Floor Lamp', image: '/media/products/P15/36.svg', price: 899900 },
        16: { name: 'Scandinavian Wooden Pinecone Pendant Lamp Shade - Charcoal Grey Finish', image: '/media/products/P16/37.svg', price: 599900 },
        17: { name: 'MATRA HAUS Modern Wooden Curved Slat Pendant Lamp Fixture', image: '/media/products/P17/39.svg', price: 749900 },
        18: { name: '3D Multi-Layered Wooden Mother and Child Silhouette Wall Art Plaque', image: '/media/products/P18/42.svg', price: 349900 },
        19: { name: 'Lotus Flower Glowing Acrylic and Wood LED Ambient Night Light', image: '/media/products/P19/45.svg', price: 199900 },
        20: { name: 'Minimalist Round Multi-Layered Wooden Desk Clock', image: '/media/products/P20/48.svg', price: 249900 },
        21: { name: 'Modern Asymmetric 3D Multi-Layered Walnut Wooden Wall Clock', image: '/media/products/P21/51.svg', price: 329900 },
        22: { name: 'Intricate 3D Multi-Layered Wooden Mandala Wall Clock', image: '/media/products/P22/54.svg', price: 399900 },
        23: { name: 'Modern Topographic Contoured 3D Layered Wooden Wall Clock', image: '/media/products/P23/57.svg', price: 349900 },
        24: { name: '3D Multi-Layered Wooden Woman Portrait with Red Lips Wall Art Plaque', image: '/media/products/P24/60.svg', price: 329900 },
        25: { name: 'Framed 3D Multi-Layered Wooden Koi Fish Shadow Box Wall Art', image: '/media/products/P25/63.svg', price: 599900 },
        26: { name: 'Circular 3D Multi-Layered Wooden Peacock Feather Wall Art Plaque', image: '/media/products/P26/66.svg', price: 399900 },
        27: { name: 'MATRA HAUS Aurora Red Curved Acrylic Rib Pendant Lamp', image: '/media/products/P27/69.svg', price: 849900 },
        28: { name: 'MATRA HAUS Organic Fluted Wave Wooden Slat Pendant Light', image: '/media/products/P28/73.svg', price: 799900 },
        29: { name: 'Framed 3D Multi-Layered Wooden Tree of Life Filigree Relief Artwork', image: '/media/products/P29/75.svg', price: 449900 },
        30: { name: 'Sacred Om (Aum) Lotus 3D Multi-Layered Wooden Mandala Wall Art', image: '/media/products/P30/79.svg', price: 399900 },
        31: { name: 'Lord Ganesha on Lotus 3D Multi-Layered Colorful Wooden Wall Art', image: '/media/products/P31/80.svg', price: 499900 },
        32: { name: 'Framed 3D Multi-Layered Wooden World Map Topographic Ocean Depth Relief Art', image: '/media/products/P32/81.svg', price: 899900 },
      };
      const resLines = lines.map((l: any) => {
        const pIdNum = l.variant_id || 1;
        const pStr = 'P' + String(pIdNum).padStart(2, '0');
        const entry = fallbackCatalog[pIdNum];
        const price = entry?.price || 499900;
        const img = entry?.image || `/media/products/${pStr}/1.svg`;
        const lineTotal = price * (l.qty || 1);
        return {
          variant_id: pIdNum,
          product_id: pStr,
          product_name: entry?.name || `Handcrafted 3D Woodcraft Piece (${pStr})`,
          variant_label: 'Standard Edition',
          image_path: img,
          image: img,
          unit_price_paise: price,
          price_paise: price,
          qty: l.qty || 1,
          line_total_paise: lineTotal,
          line_subtotal_paise: lineTotal,
          is_available: true,
        };
      });
      const subtotal = resLines.reduce((acc: number, l: any) => acc + l.line_total_paise, 0);
      const shippingPaise = subtotal >= 99900 ? 0 : 8900;
      const total = subtotal + shippingPaise;
      return new Response(JSON.stringify({
        lines: resLines,
        subtotal_paise: subtotal,
        discount_paise: 0,
        coupon_code: null,
        shipping_paise: shippingPaise,
        total_paise: total,
        free_shipping: shippingPaise === 0,
        free_shipping_threshold_paise: 99900,
        amount_for_free_shipping_paise: Math.max(0, 99900 - subtotal),
        cod_available: total <= 10000000,
        cod_advance_required: total > 5000000 && total <= 10000000,
        cod_advance_paise: total > 5000000 ? Math.round(total * 0.3) : 0,
        cod_balance_paise: total > 5000000 ? total - Math.round(total * 0.3) : total,
        cod_limit_paise: 5000000,
        cod_max_limit_paise: 10000000,
        errors: [],
      }), {
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const db = getDB(env);
    const summary = await priceCart(db, lines, couponCode);

    return new Response(JSON.stringify(summary), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error: any) {
    return new Response(JSON.stringify({ error: error.message || 'Pricing error' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};
