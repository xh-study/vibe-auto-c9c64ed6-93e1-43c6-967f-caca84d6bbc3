"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowRight, BarChart3, CheckCircle, Cloud, Users, Zap } from "lucide-react";
import { useState } from "react";

export default function Home() {
  const [email, setEmail] = useState("");

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-blue-100 to-blue-200 text-blue-950">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4 md:px-12">
        <div className="flex items-center gap-2">
          <Cloud className="h-8 w-8 text-blue-600" />
          <span className="text-xl font-bold">BlueSky</span>
        </div>
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          <a href="#features" className="hover:text-blue-600 transition-colors">Features</a>
          <a href="#testimonials" className="hover:text-blue-600 transition-colors">Testimonials</a>
          <a href="#pricing" className="hover:text-blue-600 transition-colors">Pricing</a>
        </nav>
        <Button className="hidden md:inline-flex bg-blue-600 hover:bg-blue-700 text-white">
          Get Started
        </Button>
      </header>

      {/* Hero */}
      <section className="flex flex-col items-center justify-center text-center px-6 py-20 md:py-32">
        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight max-w-3xl">
          Build the Future with <span className="text-blue-600">BlueSky</span>
        </h1>
        <p className="mt-6 max-w-xl text-lg text-blue-800">
          The all-in-one platform that scales with your ambitions. Launch faster, grow smarter, and deliver experiences your users will love.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row gap-4">
          <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8">
            Start Free Trial
          </Button>
          <Button size="lg" variant="outline" className="border-blue-600 text-blue-600 hover:bg-blue-50">
            Watch Demo
          </Button>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="px-6 py-20 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold">Everything You Need to Succeed</h2>
            <p className="mt-2 text-blue-700">Powerful features designed for modern teams.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Zap, title: "Lightning Fast", desc: "Deploy in seconds with our global edge network." },
              { icon: BarChart3, title: "Advanced Analytics", desc: "Real-time insights to drive smarter decisions." },
              { icon: Users, title: "Team Collaboration", desc: "Work together seamlessly across departments." },
            ].map(({ icon: Icon, title, desc }) => (
              <Card key={title} className="bg-white/60 backdrop-blur-sm border-blue-200/50">
                <CardHeader>
                  <Icon className="h-10 w-10 text-blue-600 mb-2" />
                  <CardTitle className="text-xl">{title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-blue-800">{desc}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-blue-600/10 py-16">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { value: "99.9%", label: "Uptime SLA" },
            { value: "250ms", label: "Global Latency" },
            { value: "10M+", label: "Requests/Day" },
            { value: "24/7", label: "Support" },
          ].map(({ value, label }) => (
            <div key={label}>
              <p className="text-3xl font-bold text-blue-700">{value}</p>
              <p className="text-sm text-blue-600 mt-1">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="px-6 py-20 md:px-12">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-12">Trusted by Industry Leaders</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              { name: "Alex Chen", role: "CTO, Innovate Inc.", quote: "BlueSky cut our deployment time by 70%. It’s a game-changer." },
              { name: "Maria Lopez", role: "Head of Product, Growthify", quote: "The analytics dashboard gives us clarity we never had before." },
            ].map(({ name, role, quote }) => (
              <Card key={name} className="bg-white/60 backdrop-blur-sm border-blue-200/50">
                <CardContent className="pt-6">
                  <p className="italic text-blue-800">“{quote}”</p>
                  <p className="mt-4 font-semibold">{name}</p>
                  <p className="text-sm text-blue-600">{role}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-20 md:px-12">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold">Ready to Elevate Your Business?</h2>
          <p className="mt-4 text-blue-700">Join thousands of teams already transforming with BlueSky.</p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              alert(`Welcome aboard, ${email}!`);
            }}
            className="mt-8 flex flex-col sm:flex-row gap-4 max-w-md mx-auto"
          >
            <div className="flex-1">
              <Label htmlFor="email" className="sr-only">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="bg-white/80 border-blue-300 placeholder-blue-500"
              />
            </div>
            <Button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white">
              Get Started Free <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </form>
          <p className="mt-4 text-xs text-blue-600 flex items-center justify-center gap-1">
            <CheckCircle className="h-4 w-4" />
            No credit card required • 14-day free trial
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-blue-200/50 px-6 py-8 text-center text-sm text-blue-700">
        © {new Date().getFullYear()} BlueSky Technologies Inc. All rights reserved.
      </footer>
    </div>
  );
}
