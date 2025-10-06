import { Link } from "react-router";
import { 
  Hotel, 
  MoreVertical, 
  Eye, 
  Edit, 
  Trash2,
  MapPin,
  Mail,
  Phone,
  Users,
  DollarSign,
  Star
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useState } from "react";

export function HotelCard({ hotel, onDelete }) {
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    setIsDeleting(true);
    await onDelete(hotel._id);
    setIsDeleting(false);
    setShowDeleteDialog(false);
  };

  // Calculate occupancy percentage
  const occupancyRate = ((hotel.totalRooms - hotel.availableRooms) / hotel.totalRooms * 100).toFixed(0);

  return (
    <>
      <div className="group relative bg-white border border-gray-200 rounded-xl p-5 hover:shadow-lg transition-all duration-200">
        <div className="flex flex-col lg:flex-row gap-5">
          {/* Hotel Image */}
          <div className="relative lg:w-48 lg:h-32 w-full h-48 flex-shrink-0">
            {hotel.image ? (
              <img 
                src={hotel.image} 
                alt={hotel.name}
                className="w-full h-full object-cover rounded-lg"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg flex items-center justify-center">
                <Hotel className="h-12 w-12 text-gray-400" />
              </div>
            )}
            {/* Occupancy Badge */}
            <div className="absolute top-2 right-2">
              <Badge 
                variant={occupancyRate > 80 ? "destructive" : occupancyRate > 50 ? "secondary" : "default"}
                className="text-xs font-semibold"
              >
                {occupancyRate}% Full
              </Badge>
            </div>
          </div>

          {/* Hotel Info */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-3 mb-3">
              <div className="flex-1">
                <h3 className="text-xl font-bold text-gray-900 mb-1">
                  {hotel.name}
                </h3>
                <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
                  <MapPin className="h-4 w-4 flex-shrink-0" />
                  <span className="truncate">{hotel.address}, {hotel.city}, {hotel.country}</span>
                </div>
              </div>
              
              {/* Category Badge */}
              <Badge 
                variant="secondary" 
                className="capitalize bg-gradient-to-r from-purple-100 to-blue-100 text-purple-700 border-0 font-semibold"
              >
                {hotel.category}
              </Badge>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-3">
              <div className="flex items-center gap-2 bg-gray-50 rounded-lg p-2">
                <div className="bg-blue-100 p-1.5 rounded">
                  <Users className="h-4 w-4 text-blue-600" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-gray-500">Total Rooms</p>
                  <p className="font-semibold text-gray-900">{hotel.totalRooms}</p>
                </div>
              </div>

              <div className="flex items-center gap-2 bg-gray-50 rounded-lg p-2">
                <div className="bg-green-100 p-1.5 rounded">
                  <Users className="h-4 w-4 text-green-600" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-gray-500">Available</p>
                  <p className="font-semibold text-green-600">{hotel.availableRooms}</p>
                </div>
              </div>

              <div className="flex items-center gap-2 bg-gray-50 rounded-lg p-2">
                <div className="bg-yellow-100 p-1.5 rounded">
                  <Star className="h-4 w-4 text-yellow-600 fill-yellow-600" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-gray-500">Rating</p>
                  <p className="font-semibold text-gray-900">{hotel.rating.toFixed(1)}/5</p>
                </div>
              </div>

              <div className="flex items-center gap-2 bg-gray-50 rounded-lg p-2">
                <div className="bg-emerald-100 p-1.5 rounded">
                  <DollarSign className="h-4 w-4 text-emerald-600" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-gray-500">Per Night</p>
                  <p className="font-semibold text-gray-900">${hotel.price}</p>
                </div>
              </div>
            </div>

            {/* Contact Info & Amenities */}
            <div className="flex flex-wrap items-center gap-4 text-xs text-gray-600 mb-3">
              <div className="flex items-center gap-1.5">
                <Phone className="h-3.5 w-3.5" />
                <span>{hotel.phoneNumber}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Mail className="h-3.5 w-3.5" />
                <span className="truncate max-w-[200px]">{hotel.email}</span>
              </div>
            </div>

            {/* Amenities */}
            {hotel.amenities && hotel.amenities.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {hotel.amenities.slice(0, 5).map((amenity, index) => (
                  <Badge 
                    key={index} 
                    variant="outline" 
                    className="text-xs font-normal bg-white"
                  >
                    {amenity}
                  </Badge>
                ))}
                {hotel.amenities.length > 5 && (
                  <Badge variant="outline" className="text-xs font-normal bg-white">
                    +{hotel.amenities.length - 5} more
                  </Badge>
                )}
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="flex lg:flex-col gap-2 lg:items-end">
            <Button asChild variant="outline" size="sm" className="flex-1 lg:flex-none">
              <Link to={`/hotels/${hotel._id}`}>
                <Eye className="mr-2 h-4 w-4" />
                View
              </Link>
            </Button>
            <Button asChild variant="outline" size="sm" className="flex-1 lg:flex-none">
              <Link to={`/admin/edit-hotel/${hotel._id}`}>
                <Edit className="mr-2 h-4 w-4" />
                Edit
              </Link>
            </Button>
            <Button 
              variant="destructive" 
              size="sm"
              className="flex-1 lg:flex-none"
              onClick={() => setShowDeleteDialog(true)}
            >
              <Trash2 className="mr-2 h-4 w-4" />
              Delete
            </Button>
          </div>
        </div>
      </div>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Hotel?</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete <span className="font-semibold text-gray-900">{hotel.name}</span>? 
              This action cannot be undone and will permanently remove all hotel data including bookings and reviews.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isDeleting}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              disabled={isDeleting}
              className="bg-red-600 hover:bg-red-700"
            >
              {isDeleting ? "Deleting..." : "Delete Hotel"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}