"use client";

import * as React from "react";
import { CheckCircle2, Mail, MessageSquare, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function ContactPage() {
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [subject, setSubject] = React.useState("");
  const [message, setMessage] = React.useState("");
  const [submitted, setSubmitted] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setName("");
    setEmail("");
    setSubject("");
    setMessage("");
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 space-y-10">
      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#168BFF]/30 bg-[#168BFF]/10 px-3 py-1 text-xs font-semibold text-[#168BFF]">
          <MessageSquare className="h-3.5 w-3.5" />
          Contact Us
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
          Get in Touch with Digital Intelligence
        </h1>
        <p className="max-w-2xl text-sm sm:text-base text-muted-foreground">
          Have questions about our cybersecurity courses, editorial
          verification, or educational partnerships? Send us a message below.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        <Card className="lg:col-span-7">
          <CardHeader>
            <CardTitle>Send a Message</CardTitle>
            <CardDescription>
              Our educational team reviews inquiries promptly.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {submitted ? (
              <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-6 text-center space-y-2">
                <CheckCircle2 className="mx-auto h-8 w-8 text-emerald-500" />
                <p className="font-semibold text-foreground">
                  Message Received
                </p>
                <p className="text-sm text-muted-foreground">
                  Thank you for contacting Digital Intelligence. Your inquiry
                  has been logged for review.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label htmlFor="c-name">Name</Label>
                    <Input
                      id="c-name"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="c-email">Email</Label>
                    <Input
                      id="c-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="c-subject">Subject</Label>
                  <Input
                    id="c-subject"
                    required
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Course feedback, editorial inquiry..."
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="c-msg">Message</Label>
                  <Textarea
                    id="c-msg"
                    required
                    minLength={10}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="How can we help?"
                  />
                </div>

                <Button type="submit">
                  <Send className="h-4 w-4" />
                  Send Message
                </Button>
              </form>
            )}
          </CardContent>
        </Card>

        <div className="space-y-4 lg:col-span-5">
          <Card>
            <CardHeader>
              <Mail className="h-5 w-5 text-[#168BFF] mb-1" />
              <CardTitle className="text-base">Editorial &amp; Support</CardTitle>
              <CardDescription>
                contact@digitalintelligence.edu
              </CardDescription>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-base">
                Responsible Disclosure Note
              </CardTitle>
              <CardDescription>
                Digital Intelligence does not host exploit code or attack
                instructions. All content is strictly educational and defensive.
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </div>
    </div>
  );
}
