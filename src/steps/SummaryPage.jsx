import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";

export default function SummaryPage() {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="w-full h-full p-4"
        >
            <h1 className="text-3xl font-bold mb-4">Summary</h1>

            <Card className="shadow-md rounded-xl p-4">
                <CardContent>
                    <p className="text-gray-600">
                        This is your summary page. Add whatever content you want here.
                    </p>
                </CardContent>
            </Card>
        </motion.div>
    );
}
