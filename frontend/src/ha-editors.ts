/**
 * Loads Home Assistant's own action and trigger editors (ha-automation-action,
 * ha-automation-trigger). They are internal to HA's frontend and only loaded when
 * the automation editor is opened, so we ask HA's router to load that part.
 * This is not a public API: if it fails, callers fall back to YAML.
 */
let loading: Promise<boolean> | undefined;

const withTimeout = <T>(p: Promise<T>, ms: number) =>
  Promise.race([p, new Promise<never>((_, reject) => setTimeout(() => reject(new Error("timeout")), ms))]);

export const loadHaEditors = (): Promise<boolean> => {
  if (customElements.get("ha-automation-action") && customElements.get("ha-automation-trigger")) {
    return Promise.resolve(true);
  }
  loading ??= (async () => {
    try {
      await withTimeout(customElements.whenDefined("partial-panel-resolver"), 5000);
      const ppr = document.createElement("partial-panel-resolver") as any;
      const routes = ppr._getRoutes?.([{ component_name: "config", url_path: "tl-config" }]);
      await routes?.routes?.["tl-config"]?.load?.();
      const config = document.createElement("ha-panel-config") as any;
      await config?.routerOptions?.routes?.automation?.load?.();
      await withTimeout(
        Promise.all([
          customElements.whenDefined("ha-automation-action"),
          customElements.whenDefined("ha-automation-trigger"),
        ]),
        5000,
      );
      return true;
    } catch (err) {
      console.warn("Timelines: HA's action/trigger editors are not available, using YAML.", err);
      return false;
    }
  })();
  return loading;
};
