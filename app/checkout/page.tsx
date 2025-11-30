"use client"
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useCartStore } from "@/store/cart-store";
import { checkoutAction } from "./checkout-action";

export default function CheckoutPage() {
    const {items, removeItem, addItem, clearCart} = useCartStore();
    const total = items.reduce((acc,item) => acc + item.price * item.quantity, 0);

    if (total === 0 || items.length === 0) {
        return (
            <div className="flex items-center justify-center h-screen">
                <h1 className="text-2xl font-semibold text-gray-600">
                    Your cart is empty!
                </h1>
            </div>
        );
    }

    return ( 
        <div className="max-w-3xl mx-auto py-12 px-4">
            <h1 className="text-4xl font-bold text-gray-900 mb-8 text-center">
                Checkout
            </h1>

            <Card className="shadow-lg border border-gray-200">
                <CardHeader className="bg-white">
                    <CardTitle className="text-2xl font-semibold text-gray-800">
                        Order Summary
                    </CardTitle>
                </CardHeader>

                <CardContent className="space-y-6 bg-white">
                    <ul className="space-y-4">
                        {items.map((item, key) => (
                            <li 
                                key={key}
                                className="flex items-center justify-between border-b pb-4"
                            >
                                <div className="flex flex-col">
                                    <span className="text-lg font-medium text-gray-800">
                                        {item.name}
                                    </span>
                                    <span className="text-gray-500 text-sm">
                                        ${((item.price * item.quantity) / 100).toFixed(2)}
                                    </span>
                                </div>

                                <div className="flex items-center space-x-3">
                                    <Button 
                                        variant="outline" 
                                        size="icon"
                                        onClick={() => removeItem(item.id)}
                                        className="h-8 w-8 rounded-full border-gray-300"
                                    >
                                        –
                                    </Button>

                                    <span className="text-lg font-semibold text-gray-800">
                                        {item.quantity}
                                    </span>

                                    <Button 
                                        onClick={() => addItem({...item, quantity: 1})}
                                        size="icon"
                                        className="h-8 w-8 rounded-full"
                                    >
                                        +
                                    </Button>
                                </div>
                            </li>
                        ))}
                    </ul>

                    <div className="text-right text-2xl font-bold text-gray-900">
                        Total: ${(total / 100).toFixed(2)}
                    </div>
                </CardContent>
            </Card>

            <form 
            action={checkoutAction}
            className="mt-8 flex flex-col items-center space-y-3"
            >
                <input type="hidden" name="items" value={JSON.stringify(items)}/>
            <Button
                variant="default" 
                className="px-8 py-3 text-lg font-medium shadow-md w-full max-w-xs"
                >
                    Proceed to Payment
                </Button>

            {/* subtle destructive action */}
            <Button
                variant="ghost"
                className="text-red-500 hover:text-red-600 hover:bg-red-50"
                onClick={(e) => {
                e.preventDefault();
                clearCart();
                }}
            >
                Clear Cart
            </Button>

            </form>

        </div>
    );
}
