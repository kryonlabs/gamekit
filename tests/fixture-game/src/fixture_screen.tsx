import { Button } from "kryon/tsx/button";
import { Text } from "kryon/tsx/text";
import { FixtureActivate, FixtureActivated, ReadAppUiHost } from "fixture_model";
import { GameLocaleText } from "translations";

export function FixtureScreen(locale: string, level: s32, title: string, action: string, done: string): boolean {
    const frame = ReadAppUiHost();
    if (frame.width < s32(0)) {
        return false;
    }
    const session = frame.session;
    const width = float32(frame.width - s32(32));
    const top = float32(frame.top);
    <Text session={session} props={{
        bounds: {x: float32(16), y: top + float32(16), width: width, height: float32(40)},
        text: GameLocaleText(locale, title),
        size: frame.font
    }}/>;
    <Text session={session} props={{
        bounds: {x: float32(16), y: top + float32(64), width: width, height: float32(80)},
        text: GameLocaleText(locale, "fixture_hint"),
        size: frame.font
    }}/>;
    const activated = FixtureActivated(level);
    if (Button({session: session, props: {
        key: u64(1),
        bounds: {x: float32(16), y: top + float32(152), width: width, height: float32(44)},
        label: GameLocaleText(locale, activated ? done : action),
        selected: activated
    }})) {
        FixtureActivate(level);
    }
    return true;
}
