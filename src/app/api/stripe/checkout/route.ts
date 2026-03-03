import { NextResponse } from "next/server";
import Stripe from "stripe";
import { auth } from "@/lib/auth";
import prisma from "@/lib/prisma";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "sk_test_mock_123", {
  apiVersion: "2023-10-16",
});

export async function POST(req: Request) {
  try {
    const sessionAuth = await auth();
    if (!sessionAuth?.user) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    const { resourceId } = await req.json();
    const resource = await prisma.resource.findUnique({ where: { id: resourceId } });

    if (!resource) {
      return new NextResponse("Resource not found", { status: 404 });
    }

    // Le prof a publié gratuitement. Pas de Stripe.
    if (resource.price === 0) {
      return NextResponse.json({ url: "/dashboard/library" }); 
    }

    // Étape Stripe classique MVP
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: [
        {
          price_data: {
            currency: "xof", // Franc CFA
            product_data: {
              name: resource.title,
              description: resource.description || "Cours educ+",
            },
            unit_amount: resource.price * 100, // Stripe veut des centimes
          },
          quantity: 1,
        },
      ],
      mode: "payment",
      success_url: `${process.env.NEXT_PUBLIC_APP_URL}/dashboard/library?success=1`,
      cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/dashboard/library?canceled=1`,
      client_reference_id: sessionAuth.user.id,
      metadata: {
        resourceId: resource.id,
        authorId: resource.authorId,
      }
    });

    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error("[STRIPE_CHECKOUT]", error);
    return new NextResponse("Internal API Error", { status: 500 });
  }
}
