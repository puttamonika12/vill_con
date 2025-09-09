import { Header } from "@/components/header";
import { ComplaintForm } from "@/components/complaint-form";

export default function SubmitComplaintPage() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />
      <main className="flex-1">
        <div className="container mx-auto max-w-2xl py-12 px-4">
            <div className="space-y-2 text-center mb-10">
                <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline">Raise a Complaint</h1>
                <p className="text-muted-foreground">Fill out the form below to report an issue in the village.</p>
            </div>
            <ComplaintForm />
        </div>
      </main>
    </div>
  );
}
