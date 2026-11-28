import { AppMessage } from "apps/node_types";
import { RunNodeApp } from "apps/node_app";
import { FixtureScore } from "fixture_model";
import { FixtureScreen } from "fixture_screen";
import { GameLocaleText } from "translations";

export function Main(): s32 {
    return RunNodeApp(FixtureFrame, FixtureBack);
}

function FixtureFrame(message: AppMessage): boolean {
    return FixtureScreen(message.locale, s32(1), "fixture_title", "fixture_play", "fixture_played") &&
        FixtureScore(s32(1)) === s32(10);
}

function FixtureBack(message: AppMessage): boolean {
    return FixtureScore(s32(1)) === s32(10) &&
        GameLocaleText(message.locale, "fixture_title").count > s64(0);
}
