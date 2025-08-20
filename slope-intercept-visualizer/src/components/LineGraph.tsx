import React, { useEffect, useRef } from 'react';

interface LineGraphProps {
    slope: number;
    intercept: number;
}

const LineGraph: React.FC<LineGraphProps> = ({ slope, intercept }) => {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (canvas) {
            const context = canvas.getContext('2d');
            if (context) {
                const width = canvas.width;
                const height = canvas.height;

                // Clear the canvas
                context.clearRect(0, 0, width, height);

                // Draw the axes
                context.beginPath();
                context.moveTo(0, height / 2);
                context.lineTo(width, height / 2);
                context.moveTo(width / 2, 0);
                context.lineTo(width / 2, height);
                context.strokeStyle = '#000';
                context.stroke();

                // Draw the line based on slope and intercept
                context.beginPath();
                const x1 = -width / 2;
                const y1 = slope * x1 + intercept;
                const x2 = width / 2;
                const y2 = slope * x2 + intercept;

                context.moveTo(x1 + width / 2, height / 2 - y1);
                context.lineTo(x2 + width / 2, height / 2 - y2);
                context.strokeStyle = 'red';
                context.stroke();
            }
        }
    }, [slope, intercept]);

    return <canvas ref={canvasRef} width={400} height={400} />;
};

export default LineGraph;