import React from "react";
import {
  InteractiveDashboard,
  InteractiveQuestion,
  MetabaseProvider,
  defineMetabaseAuthConfig,
} from "@metabase/embedding-sdk-react";

const METABASE_URL = "https://puffed-foam.metabaseapp.com";

const authConfig = defineMetabaseAuthConfig({
  metabaseInstanceUrl: METABASE_URL,
  apiKey: "mb_Q2J+S+AAf7QyiVbr4XMHfGmixzAXi76lpCY9No3chHA=",
});

// Standalone component that can be consumed by Angular
export default function MetabaseEmbed({ 
  dashboardId = 25, 
  questionId = 390, 
  style = { minWidth: "100vw", minHeight: "100vh" } 
}) {
  return (
    <MetabaseProvider authConfig={authConfig}>
      <InteractiveDashboard dashboardId={dashboardId} style={style} drillThroughQuestionProps={{ questionId: 390 }} />
      {/* {questionId && <InteractiveQuestion questionId={25} />} */}
    </MetabaseProvider>
  );
}

