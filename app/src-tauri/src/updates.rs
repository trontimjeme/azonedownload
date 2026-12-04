//! AZONE updates are disabled until an independent signed release channel is ready.
use serde::Serialize;
use tauri::AppHandle;
use crate::commands::CmdResult;

#[derive(Debug, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct UpdateInfo {
    pub version: String,
    pub current: String,
    pub notes: Option<String>,
    pub can_install: bool,
}

#[tauri::command]
pub async fn check_update(_app: AppHandle) -> CmdResult<Option<UpdateInfo>> {
    Ok(None)
}

#[tauri::command]
pub async fn install_update(_app: AppHandle) -> CmdResult<()> {
    Err("AZONE automatic updates are disabled until a signed AZONE release channel is available.".into())
}
