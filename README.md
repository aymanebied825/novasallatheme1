# Nova - ثيم فاخر لمنصة سلة ✨

ثيم Premium احترافي لمنصة [سلة](https://salla.dev) مبني على نظام **Twilight** باستخدام:

- **Twig** للقوالب
- **Tailwind CSS** للتنسيقات (نظام ألوان فاخر: أبيض ناصع + ذهبي #C9A86A + أسود فاخر)
- **Alpine.js** للتفاعلات (سلايدر، بحث Full Screen، عداد تنازلي، Quick View)

## المزايا

- 🎨 لوحة تخصيص كاملة: اللون الرئيسي، الخط (Cairo / IBM Plex Arabic / Alexandria)، استدارة الحواف، عدد الأعمدة
- 📌 هيدر Sticky يتحول إلى Glass/Blur عند التمرير
- 🔍 بحث Full Screen مع اقتراحات مباشرة
- 🖼️ Hero ضخم مع سلايدر تلقائي ونقاط وأسهم
- 🛍️ بطاقات منتجات Premium: Badges، مفضلة، Quick View، Hover Animations
- ⏱️ عداد تنازلي لعروض اليوم
- ♾️ Infinite Scroll في صفحات التصنيف مع Skeleton Loading
- 📱 Responsive بالكامل (Desktop / Tablet / Mobile) + RTL

## البنية

```
├── twilight.json          # إعدادات الثيم ومكونات الصفحة الرئيسية
├── src/
│   ├── assets/
│   │   ├── styles/app.css # Tailwind + Design Tokens
│   │   └── js/app.js      # Alpine.js + Salla Events
│   └── views/
│       ├── layouts/master.twig
│       ├── components/    # الهيدر، الفوتر، بطاقة المنتج، أقسام الرئيسية
│       └── pages/         # الرئيسية، التصنيف، المنتج، السلة، 404
```

## التطوير المحلي

```bash
npm install -g @salla.sa/cli   # تثبيت Salla CLI
salla login                     # تسجيل الدخول
npm install                     # تثبيت الاعتماديات
npm run watch                   # بناء الأصول أثناء التطوير
salla theme serve               # معاينة الثيم مباشرة على متجرك التجريبي
```

## النشر

```bash
npm run build
salla theme push
```

راجع [توثيق سلة للمطورين](https://docs.salla.dev/) لكامل التفاصيل.
