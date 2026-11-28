// Hosted game composition; the add-on imports the same native scoring rules.
import { AppMessage } from "apps/node_types";
import { RunNodeApp } from "apps/node_app";
import { ReadAppUiHost, FixtureScore } from "fixture_model";
import { GameLocaleText } from "translations";
import { Text } from "kryon/tsx/text";
import * as NativeText from "kryon/text";
import * as Geometry from "kryon/geometry";

export function Main(): s32 {
    return RunNodeApp(FixtureFrame, FixtureBack);
}

function FixtureFrame(message: AppMessage): boolean {
    const frame = ReadAppUiHost();
    if (frame.width < s32(0)) {
        return false;
    }
    <Text
        session={frame.session}
        props={nativeInit<NativeText.Props>({
            bounds: nativeInit<Geometry.Rectangle>({
                x: float32(16),
                y: float32(frame.top + s32(16)),
                width: float32(frame.width - s32(32)),
                height: float32(40)
            }),
            text: GameLocaleText(message.locale, "fixture_title"),
            size: frame.font
        })}
    />;
    <Text
        session={frame.session}
        props={nativeInit<NativeText.Props>({
            bounds: nativeInit<Geometry.Rectangle>({
                x: float32(16),
                y: float32(frame.top + s32(64)),
                width: float32(frame.width - s32(32)),
                height: float32(80)
            }),
            text: GameLocaleText(message.locale, "fixture_hint"),
            size: frame.font
        })}
    />;
    return FixtureScore(s32(1)) === s32(10);
}

function FixtureBack(message: AppMessage): boolean {
    return FixtureScore(s32(1)) === s32(10) &&
        GameLocaleText(message.locale, "fixture_title").count > s64(0);
}
