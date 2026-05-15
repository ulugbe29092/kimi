# Do'kon Tizimi - Professional Store Management System

## Texnologiyalar

- **Frontend:** Next.js 14 (App Router) + TypeScript
- **Styling:** Tailwind CSS + shadcn/ui
- **Animatsiyalar:** Framer Motion
- **Database:** PostgreSQL + Prisma ORM
- **Auth:** NextAuth.js (JWT + Credentials)
- **State:** TanStack Query (React Query)
- **Til:** next-intl (uz/en/ru)
- **PDF/Excel:** jsPDF + SheetJS
- **Notifications:** Sonner (toast)

## O'rnatish

### 1. Loyihani yaratish

```bash
# Boshqa joyda yangi loyiha yaratish
npx create-next-app@latest dokon --typescript --tailwind --app

# Yoki bu fayllarni mavjud loyihaga nusxalash
```

### 2. Kerakli paketlarni o'rnatish

```bash
cd dokon

npm install prisma @prisma/client
npm install next-auth @next-auth/prisma-adapter
npm install bcryptjs @types/bcryptjs
npm install framer-motion
npm install next-intl
npm install @tanstack/react-query
npm install sonner
npm install jspdf jspdf-autotable
npm install xlsx
npm install lucide-react
npm install class-variance-authority clsx tailwind-merge
npm install @radix-ui/react-slot
npm install tailwindcss-animate
```

### 3. Prisma sozlash

```bash
npx prisma init
# schema.prisma faylini prisma/schema.prisma ga nusxalang
npx prisma migrate dev --name init
npx prisma generate
```

### 4. Ma'lumotlar bazasini to'ldirish

```bash
npx prisma db seed
```

### 5. Muhit o'zgaruvchilarini sozlash

`.env` faylini yarating:

```env
DATABASE_URL="postgresql://username:password@localhost:5432/dokon_db"
NEXTAUTH_SECRET="your-super-secret-key"
NEXTAUTH_URL="http://localhost:3000"
```

### 6. Ishga tushirish

```bash
npm run dev
```

## Demo Loginlar

| Login | Parol | Rol |
|-------|-------|-----|
| admin | admin123 | Admin |
| boss | boss123 | Boshliq |
| seller | seller123 | Sotuvchi |
| store | store123 | Omborchi |

## Rollar va Huquqlar

### Admin
- Foydalanuvchi qo'shadi, o'chiradi, tahrirlaydi
- Login va parolni o'zi belgilaydi
- Hamma sahifalarni ko'radi va boshqaradi
- Narxlarni kiritadi va o'zgartiradi
- Bildirishnoma yozadi
- Hisobotlarni ko'radi

### Boshliq
- Xodimlar davomat vaqtini kiritadi
- Mahsulot kirim va chiqim qiladi
- Mahsulot qo'shadi va tahrirlaydi
- Bildirishnomalarni ko'radi
- Hisobotlarni ko'radi

### Sotuvchi
- Mahsulot chiqim kiritadi
- Yangi mahsulot nomi qo'shadi
- O'z kirim/chiqim tarixini ko'radi

### Omborchi
- Mahsulot kirim kiritadi
- Yangi mahsulot nomi qo'shadi
- O'z kirim/chiqim tarixini ko'radi

## Papka Tuzilmasi

```
dokon/
├── app/
│   ├── [locale]/
│   │   ├── (auth)/
│   │   │   └── login/
│   │   ├── (dashboard)/
│   │   │   ├── dashboard/
│   │   │   ├── products/
│   │   │   ├── transactions/
│   │   │   ├── employees/
│   │   │   ├── attendance/
│   │   │   ├── reports/
│   │   │   ├── notifications/
│   │   │   ├── profile/
│   │   │   └── admin/
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── api/
│   │   ├── auth/[...nextauth]/
│   │   ├── dashboard/
│   │   ├── products/
│   │   ├── transactions/
│   │   ├── employees/
│   │   ├── attendance/
│   │   ├── reports/
│   │   └── notifications/
│   ├── globals.css
│   └── layout.tsx
├── components/
│   ├── ui/
│   ├── dashboard/
│   ├── layout/
│   └── providers.tsx
├── lib/
│   ├── prisma.ts
│   ├── auth.ts
│   └── utils.ts
├── prisma/
│   ├── schema.prisma
│   └── seed.ts
├── messages/
│   ├── uz.json
│   ├── en.json
│   └── ru.json
├── types/
├── middleware.ts
├── i18n.ts
└── package.json
```

## Xususiyatlar

- ✅ JWT-based autentifikatsiya
- ✅ Role-based access control (RBAC)
- ✅ Real-time bildirishnomalar
- ✅ PDF va Excel export
- ✅ Dark/Light mode
- ✅ Responsive design
- ✅ Framer Motion animatsiyalar
- ✅ Multi-language (uz/en/ru)
- ✅ Kam qoldiq ogohlantirish
- ✅ Davomat boshqaruvi
- ✅ Hisobotlar (kunlik/haftalik/oylik)

## Muallif

Professional do'kon boshqaruv tizimi
