import { Avatar, AvatarFallback } from "@/components/ui/avatar"

const testimonials = [
    {
        name: "Sarah Chen",
        role: "Product Manager",
        content:
            "Streamline has completely transformed how our team works. The real-time sync is a game changer.",
        avatar: "SC",
    },
    {
        name: "Mark Johnson",
        role: "Tech Lead",
        content:
            "The analytics features give us the visibility we need to optimize our sprints. Highly recommended.",
        avatar: "MJ",
    },
    {
        name: "Emily Davis",
        role: "Designer",
        content:
            "Beautiful interface and intuitive user experience. It&apos;s a joy to use every day.",
        avatar: "ED",
    },
]

export function Testimonials() {
    return (
        <section id="testimonials" className="container py-8 md:py-12 lg:py-24">
            <div className="mx-auto flex max-w-[58rem] flex-col items-center space-y-4 text-center mb-10">
                <h2 className="font-heading text-3xl leading-[1.1] sm:text-3xl md:text-6xl font-bold">
                    Trusted by Teams
                </h2>
                <p className="max-w-[85%] leading-normal text-muted-foreground sm:text-lg sm:leading-7">
                    See what our customers have to say about Streamline.
                </p>
            </div>
            <div className="mx-auto flex flex-wrap justify-center gap-8 md:max-w-[64rem]">
                {testimonials.map((testimonial) => (
                    <div
                        key={testimonial.name}
                        className="flex flex-col justify-between rounded-lg border p-6 shadow-sm w-full sm:w-[calc(50%-2rem)] md:w-[calc(33.33%-2rem)] max-w-[350px]"
                    >
                        <p className="text-muted-foreground mb-4">&quot;{testimonial.content}&quot;</p>
                        <div className="flex items-center space-x-4">
                            <Avatar>
                                <AvatarFallback>{testimonial.avatar}</AvatarFallback>
                            </Avatar>
                            <div>
                                <p className="text-sm font-semibold">{testimonial.name}</p>
                                <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}
