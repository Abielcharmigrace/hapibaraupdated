import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { HomeIcon, ArrowLeftIcon, SearchIcon } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center px-4">
      <Card className="w-full max-w-md text-center">
        <CardHeader>
          <div className="text-6xl mb-4">🦫</div>
          <CardTitle className="text-2xl font-bold text-gray-900">
            Oops! Page Not Found
          </CardTitle>
          <p className="text-gray-600 mt-2">
            The page you're looking for doesn't exist or has been moved.
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button asChild>
              <Link href="/">
                <HomeIcon className="w-4 h-4 mr-2" />
                Go Home
              </Link>
            </Button>
            <Button variant="outline" onClick={() => window.history.back()}>
              <ArrowLeftIcon className="w-4 h-4 mr-2" />
              Go Back
            </Button>
          </div>
          
          <div className="pt-4 border-t">
            <p className="text-sm text-gray-500 mb-3">
              Looking for something specific?
            </p>
            <div className="flex flex-col gap-2">
              <Button variant="ghost" size="sm" asChild>
                <Link href="/events">Browse Events</Link>
              </Button>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/recipes">Explore Recipes</Link>
              </Button>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/store">Visit Store</Link>
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
