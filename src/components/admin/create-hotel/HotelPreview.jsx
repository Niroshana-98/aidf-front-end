import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Upload, X, MapPin } from "lucide-react";

export function HotelPreview({ imagePreview, setImagePreview, form }) {
  return (
    <Card className="border-none shadow-lg sticky top-6">
      <CardHeader>
        <CardTitle className="text-lg">Hotel Preview</CardTitle>
        <CardDescription>See how your hotel will appear</CardDescription>
      </CardHeader>
      <CardContent>
        {imagePreview ? (
          <div className="relative group">
            <img
              src={imagePreview}
              alt="Hotel preview"
              className="w-full h-64 object-cover rounded-lg"
              onError={() => setImagePreview("")}
            />
            <Button
              type="button"
              variant="destructive"
              size="icon"
              className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
              onClick={() => {
                setImagePreview("");
                form.setValue("image", "");
              }}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        ) : (
          <div className="w-full h-64 bg-gray-100 rounded-lg flex flex-col items-center justify-center text-gray-400">
            <Upload className="h-12 w-12 mb-2" />
            <p className="text-sm">Image preview will appear here</p>
          </div>
        )}

        {/* Quick Info Preview */}
        {form.watch("name") && (
          <div className="mt-4 space-y-2">
            <h3 className="font-semibold text-gray-900">{form.watch("name")}</h3>
            {form.watch("location") && (
              <p className="text-sm text-gray-600 flex items-center gap-1">
                <MapPin className="h-3 w-3" />
                {form.watch("location")}
              </p>
            )}
            {form.watch("price") > 0 && (
              <p className="text-lg font-bold text-gray-900">
                ${form.watch("price")} / night
              </p>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}