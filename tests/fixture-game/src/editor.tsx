import { AppMessage } from "apps/node_types";
import { RunNodeApp } from "apps/node_app";
import { FixtureScore } from "fixture_model";
import { FixtureScreen } from "fixture_screen";
import { GameLocaleText } from "translations";

export function Main(): s32 {
    return RunNodeApp(EditorFrame, EditorBack);
}

function EditorFrame(message: AppMessage): boolean {
    return FixtureScreen(message.locale, s32(2), "fixture_editor_title", "fixture_apply", "fixture_applied") &&
        FixtureScore(s32(2)) === s32(20);
}

function EditorBack(message: AppMessage): boolean {
    return FixtureScore(s32(2)) === s32(20) &&
        GameLocaleText(message.locale, "fixture_editor_title").count > s64(0);
}
