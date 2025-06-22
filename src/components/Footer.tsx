"use client";
import { useTheme } from "next-themes";
import { FooterLink, SocialIcon } from "./helpers/footer";

export function Footer() {
    return (
        <footer
            className="w-full mt-8 sm:mt-12 py-6 sm:py-8 px-4 sm:px-6 lg:px-8"
            style={{
                backgroundColor: "var(--card)",
                color: "var(--card-foreground)",
                borderTop: "1px solid var(--border)"
            }}
        >
            <div className="max-w-6xl mx-auto">
                <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-2 md:grid-cols-4 md:gap-8">
                    <div className="space-y-3 sm:space-y-4 col-span-2 sm:col-span-2 md:col-span-1">
                        <h3
                            className="text-lg font-bold"
                            style={{ color: "var(--primary)" }}
                        >
                            FitWell
                        </h3>
                        <p className="text-xs sm:text-sm" style={{ color: "var(--muted-foreground)" }}>
                            Your comprehensive fitness and wellness tracker designed to help you achieve your health goals.
                        </p>
                        <div className="flex space-x-3 sm:space-x-4">
                            <SocialIcon icon="twitter" />
                            <SocialIcon icon="instagram" />
                            <SocialIcon icon="facebook" />
                            <SocialIcon icon="youtube" />
                        </div>
                    </div>
                    <div className="space-y-3 sm:space-y-4">
                        <h4 className="text-xs sm:text-sm font-semibold">Features</h4>
                        <nav className="flex flex-col space-y-1 sm:space-y-2">
                            <FooterLink href="#">Workout Tracking</FooterLink>
                            <FooterLink href="#">Nutrition Planning</FooterLink>
                            <FooterLink href="#">Wellness Checklists</FooterLink>
                            <FooterLink href="#">Progress Analytics</FooterLink>
                        </nav>
                    </div>                    <div className="space-y-3 sm:space-y-4">
                        <h4 className="text-xs sm:text-sm font-semibold">Resources</h4>
                        <nav className="flex flex-col space-y-1 sm:space-y-2">
                            <FooterLink href="#">Workout Library</FooterLink>
                            <FooterLink href="#">Nutrition Guides</FooterLink>
                            <FooterLink href="#">Recovery Tips</FooterLink>
                            <FooterLink href="#">Mindfulness Practices</FooterLink>
                        </nav>
                    </div>
                    

                    <div className="space-y-3 sm:space-y-4">
                        <h4 className="text-xs sm:text-sm font-semibold">Company</h4>
                        <nav className="flex flex-col space-y-1 sm:space-y-2">
                            <FooterLink href="#">About Us</FooterLink>
                            <FooterLink href="#">Careers</FooterLink>
                            <FooterLink href="#">Blog</FooterLink>
                            <FooterLink href="#">Contact</FooterLink>
                        </nav>
                    </div>        </div>

                <div className="mt-6 sm:mt-8 p-4 sm:p-6 rounded-xl bg-opacity-50" style={{ backgroundColor: "var(--background)" }}>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 items-center">
                        <div className="md:col-span-1">
                            <h4 className="text-sm sm:text-base font-medium mb-1 sm:mb-2">Stay updated</h4>
                            <p className="text-xs sm:text-sm" style={{ color: "var(--muted-foreground)" }}>
                                Subscribe to our newsletter for tips, workouts, and wellness insights.
                            </p>
                        </div>

                        <div className="md:col-span-2">
                            <div className="flex flex-col sm:flex-row gap-2 sm:gap-0">
                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                    className="w-full px-3 py-2 sm:rounded-l-lg sm:rounded-r-none rounded-lg text-xs sm:text-sm border"
                                    style={{
                                        backgroundColor: "var(--background)",
                                        borderColor: "var(--border)",
                                        color: "var(--foreground)"
                                    }}
                                />                                <button
                                    className="px-4 py-2 text-xs sm:text-sm font-medium sm:rounded-r-lg sm:rounded-l-none rounded-lg transition-all duration-300 hover:shadow-md active:translate-y-0.5 relative overflow-hidden group"
                                    style={{
                                        backgroundColor: "var(--primary)",
                                        color: "var(--primary-foreground)"
                                    }}
                                >
                                    <span className="relative z-10">Subscribe</span>
                                    <span 
                                        className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"
                                        aria-hidden="true"
                                    ></span>
                                </button>
                            </div>
                            <p className="mt-2 text-xs" style={{ color: "var(--muted-foreground)" }}>
                                We respect your privacy. Unsubscribe at any time.
                            </p>
                        </div>
                    </div>
                </div>

                <div
                    className="mt-6 sm:mt-8 pt-4 sm:pt-6 border-t flex flex-col sm:flex-row justify-between items-center"
                    style={{ borderColor: "var(--border)" }}
                >
                    <p className="text-xs" style={{ color: "var(--muted-foreground)" }}>
                        &copy; {new Date().getFullYear()} FitWell. All rights reserved.
                    </p>
                    <div className="flex space-x-4 mt-3 sm:mt-0">
                        <FooterLink href="#" small>Privacy Policy</FooterLink>
                        <FooterLink href="#" small>Terms of Service</FooterLink>
                        <FooterLink href="#" small>Cookie Policy</FooterLink>
                    </div>
                </div>
            </div>
        </footer>
    );
}

