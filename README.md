This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Supabase Setup (Required for Authentication)

1. Create a Supabase project at https://supabase.com/
2. Go to Authentication > Settings in your Supabase dashboard
3. Copy your project URL and anon key
4. Update `lib/supabase.js` with your config:

```javascript
const supabaseConfig = {
  supabaseUrl: "https://your-project.supabase.co",
  supabaseKey: "your-anon-key"
};
```

5. Install Supabase: `npm install @supabase/supabase-js`

## Payment Processing

This application uses Amazon for payment processing. When users click "Order on Amazon":

1. They are redirected to Amazon.com
2. You can manually fulfill orders from your Amazon seller account
3. No payment processing setup required

### Alternative Payment Options

If you want to add payment processing later, consider:
- **Stripe**: Secure online payments
- **PayPal**: Popular payment processor
- **Manual Processing**: Bank transfers, cash on delivery

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
