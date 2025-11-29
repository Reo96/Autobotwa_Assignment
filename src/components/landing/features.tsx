import { Zap, BarChart, Users } from "lucide-react"

const features = [
    {
        name: "Real-time Sync",
        description:
            "Collaborate with your team in real-time. Changes are saved instantly and synced across all devices.",
        icon: Zap,
    },
    {
        name: "Advanced Analytics",
        description:
            "Gain insights into your team's performance with detailed analytics and reporting tools.",
        icon: BarChart,
    },
    {
        name: "Team Collaboration",
        description:
            "Built for teams of all sizes. Manage permissions, roles, and access with ease.",
        icon: Users,
    },
]

export function Features() {
    return (
        <section id="features" className="container space-y-6 py-8 md:py-12 lg:py-24 bg-slate-50 dark:bg-transparent rounded-3xl my-8">
            <div className="mx-auto flex max-w-[58rem] flex-col items-center space-y-4 text-center">
                <h2 className="font-heading text-3xl leading-[1.1] sm:text-3xl md:text-6xl font-bold">
                    Features
                </h2>
                <p className="max-w-[85%] leading-normal text-muted-foreground sm:text-lg sm:leading-7">
                    Everything you need to manage your projects and teams effectively.
                </p>
            </div>
            <div className="mx-auto flex flex-wrap justify-center gap-4 md:max-w-[64rem]">
                {features.map((feature) => (
                    <div
                        key={feature.name}
                        className="relative overflow-hidden rounded-lg border bg-background p-2 w-full sm:w-[calc(50%-1rem)] md:w-[calc(33.33%-1rem)] max-w-[350px]"
                    >
                        <div className="flex h-[180px] flex-col justify-between rounded-md p-6">
                            <feature.icon className="h-12 w-12 text-primary" />
                            <div className="space-y-2">
                                <h3 className="font-bold">{feature.name}</h3>
                                <p className="text-sm text-muted-foreground">
                                    {feature.description}
                                </p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}
