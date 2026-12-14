import { useEffect, useId } from 'react';
import { StyleSheet, useWindowDimensions } from 'react-native';
import Animated, {
    useAnimatedStyle,
    useFrameCallback,
    useReducedMotion,
    useSharedValue,
} from 'react-native-reanimated';
import Svg, { Circle, Defs, RadialGradient, Stop } from 'react-native-svg';

type AnimatedOrbProps = {
    size?: number;
    color?: [string, string];
    initialX?: number;
    initialY?: number;
    duration?: number;
    movementX?: number;
    movementY?: number;
};

export default function AnimatedOrb({
    size = 240,
    color = ['#A78BFA', '#60A5FA'],
    initialX = 0,
    initialY = 0,
    duration = 4000,
    movementX = 150,
    movementY = 150,
}: AnimatedOrbProps) {
    const { width, height } = useWindowDimensions();
    const maxX = Math.max(0, width - size);
    const maxY = Math.max(0, height - size);
    const x = useSharedValue(Math.max(0, Math.min(initialX, maxX)));
    const y = useSharedValue(Math.max(0, Math.min(initialY, maxY)));
    const directionX = useSharedValue(movementX < 0 ? -1 : 1);
    const directionY = useSharedValue(movementY < 0 ? -1 : 1);
    const reducedMotion = useReducedMotion();
    const gradientId = `orb-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;

    useEffect(() => {
        x.value = Math.max(0, Math.min(initialX, maxX));
        y.value = Math.max(0, Math.min(initialY, maxY));
        directionX.value = movementX < 0 ? -1 : 1;
        directionY.value = movementY < 0 ? -1 : 1;
    }, [initialX, initialY, maxX, maxY, movementX, movementY, x, y, directionX, directionY]);

    useFrameCallback((frame) => {
        if (reducedMotion || !frame.timeSincePreviousFrame || duration <= 0) return;
        const elapsed = frame.timeSincePreviousFrame;
        // Reflect the travelled distance at each edge, even if a frame crosses it.
        const advance = (position: number, direction: number, distance: number, limit: number) => {
            'worklet';
            if (limit <= 0) return { position: 0, direction };
            const phase = direction > 0 ? position : 2 * limit - position;
            const next = (phase + distance) % (2 * limit);
            return next < limit
                ? { position: next, direction: 1 }
                : { position: 2 * limit - next, direction: -1 };
        };
        const nextX = advance(x.value, directionX.value, Math.abs(movementX) * elapsed / duration, maxX);
        const nextY = advance(y.value, directionY.value, Math.abs(movementY) * elapsed / duration, maxY);
        x.value = nextX.position;
        y.value = nextY.position;
        directionX.value = nextX.direction;
        directionY.value = nextY.direction;
    });

    const animatedStyle = useAnimatedStyle(() => ({
        transform: [
            { translateX: x.value },
            { translateY: y.value },
        ],
    }));

    return (
        <Animated.View pointerEvents="none" style={[{ position: 'absolute', left: 0, top: 0, width: size, height: size }, animatedStyle]}>
            <Svg width={size} height={size} viewBox="0 0 100 100" style={StyleSheet.absoluteFill}>
                <Defs>
                    <RadialGradient id={gradientId} cx="50%" cy="50%" r="50%">
                        <Stop offset="0%" stopColor={color[0]} stopOpacity={1} />
                        <Stop offset="100%" stopColor={color[1]} stopOpacity={1} />
                    </RadialGradient>
                </Defs>
                <Circle cx="50" cy="50" r="50" fill={`url(#${gradientId})`} />
            </Svg>
        </Animated.View>
    );
}
