import { Button } from "@/components/ui/button"
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { Check } from "lucide-react"

const tiers = [
    {
        name: "Starter",
        price: "$0",
        description: "Essential features for individuals.",
        features: ["1 User", "5 Projects", "Basic Analytics", "Community Support"],
    },
    {
        name: "Pro",
        price: "$29",
        description: "Perfect for growing teams.",
        features: [
            "Up to 10 Users",
            "Unlimited Projects",
            "Advanced Analytics",
            "Priority Support",
            "Custom Integrations",
        ],
    },
    {
        name: "Enterprise",
        price: "Custom",
        description: "For large organizations.",
        features: [
            "Unlimited Users",
            "Unlimited Projects",
            "Enterprise Security",
            "24/7 Dedicated Support",
            "SLA",
        ],
    },
]

export function Pricing() {
    return (
        <section id="pricing" className="container py-8 md:py-12 lg:py-24">
            <div className="mx-auto flex max-w-[58rem] flex-col items-center space-y-4 text-center mb-10">
                <h2 className="font-heading text-3xl leading-[1.1] sm:text-3xl md:text-6xl font-bold">
                    Simple Pricing
                </h2>
                <p className="max-w-[85%] leading-normal text-muted-foreground sm:text-lg sm:leading-7">
                    Choose the plan that&apos;s right for you.
                </p>
            </div>
            <div className="flex flex-wrap justify-center gap-8">
                {tiers.map((tier) => (
                    <Card key={tier.name} className="flex flex-col justify-between w-full sm:w-[calc(50%-2rem)] lg:w-[calc(33.33%-2rem)] max-w-[350px]">
                        <CardHeader>
                            <CardTitle className="text-2xl">{tier.name}</CardTitle>
                            <CardDescription>{tier.description}</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="text-4xl font-bold mb-4">{tier.price}</div>
                            <ul className="space-y-2 text-sm">
                                {tier.features.map((feature) => (
                                    <li key={feature} className="flex items-center">
                                        <Check className="mr-2 h-4 w-4 text-primary" />
                                        {feature}
                                    </li>
                                ))}
                            </ul>
                        </CardContent>
                        <CardFooter>
                            <Button className="w-full">Get Started</Button>
                        </CardFooter>
                    </Card>
                ))}
            </div>
        </section>
    )
}
