import React, { useEffect, useState } from "react";

function injectCashFlowLensStyles() {
  if (document.getElementById("cashflowlens-styles")) return;

  const style = document.createElement("style");
  style.id = "cashflowlens-styles";
  style.innerHTML = `
    :root {
      --cfl-bg: #f9fafb;
      --cfl-bg-elevated: #ffffff;
      --cfl-border-subtle: #e5e7eb;
      --cfl-text-main: #111827;
      --cfl-text-muted: #6b7280;
      --cfl-primary: #4f46e5;
      --cfl-primary-soft: #eef2ff;
      --cfl-primary-strong: #6366f1;
      --cfl-success: #10b981;
      --cfl-danger: #ef4444;
      --cfl-radius-lg: 18px;
      --cfl-radius-md: 12px;
      --cfl-shadow-soft: 0 18px 45px rgba(15, 23, 42, 0.08);
      --cfl-shadow-subtle: 0 4px 18px rgba(15, 23, 42, 0.05);
      --cfl-transition-fast: 0.18s ease-out;
      --cfl-transition-med: 0.25s ease-out;
    }

    body.cfl-dark {
      background: radial-gradient(circle at top left, #1e1b4b 0, #0f172a 40%, #020617 100%);
      color: #e5e7eb;
    }

    .cfl-root {
      font-family: system-ui, -apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI", sans-serif;
      color: var(--cfl-text-main);
      background: radial-gradient(circle at top left, #eef2ff 0, #f9fafb 40%, #f3f4f6 100%);
      min-height: 100vh;
      display: flex;
    }

    .cfl-shell {
      display: flex;
      width: 100%;
      max-width: 1440px;
      margin: 0 auto;
      padding: 16px;
      box-sizing: border-box;
      gap: 16px;
      position: relative;
    }

    .cfl-sidebar {
      width: 74px;
      background: rgba(15, 23, 42, 0.98);
      border-radius: 24px;
      padding: 16px 12px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      box-shadow: 0 20px 60px rgba(15, 23, 42, 0.55);
      position: sticky;
      top: 16px;
      height: calc(100vh - 32px);
      z-index: 20;
    }

    .cfl-logo {
      width: 40px;
      height: 40px;
      border-radius: 999px;
      background: radial-gradient(circle at 20% 0, #a5b4fc, #4f46e5 30%, #0f172a 100%);
      display: flex;
      align-items: center;
      justify-content: center;
      color: #f9fafb;
      font-weight: 700;
      font-size: 18px;
      letter-spacing: 0.06em;
      margin-bottom: 24px;
      box-shadow: 0 10px 30px rgba(79, 70, 229, 0.6);
    }

    .cfl-nav {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    .cfl-nav-item {
      width: 46px;
      height: 46px;
      border-radius: 999px;
      border: none;
      outline: none;
      background: rgba(15, 23, 42, 0.9);
      color: #9ca3af;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      position: relative;
      transition: all var(--cfl-transition-fast);
      font-size: 19px;
    }

    .cfl-nav-item:hover {
      background: rgba(30, 64, 175, 0.9);
      color: #e5e7eb;
      transform: translateY(-1px);
    }

    .cfl-nav-active {
      background: linear-gradient(135deg, #4f46e5, #6366f1);
      color: #f9fafb;
      box-shadow: 0 10px 30px rgba(79, 70, 229, 0.9);
    }

    .cfl-nav-tooltip {
      position: absolute;
      left: 56px;
      background: #020617;
      color: #e5e7eb;
      border-radius: 999px;
      padding: 4px 10px;
      font-size: 11px;
      white-space: nowrap;
      opacity: 0;
      transform: translateX(-4px);
      pointer-events: none;
      transition: all var(--cfl-transition-fast);
    }

    .cfl-nav-item:hover .cfl-nav-tooltip {
      opacity: 1;
      transform: translateX(0);
    }

    .cfl-sidebar-bottom {
      display: flex;
      flex-direction: column;
      gap: 12px;
      align-items: center;
    }

    .cfl-avatar {
      width: 40px;
      height: 40px;
      border-radius: 999px;
      border: 1px solid rgba(148, 163, 184, 0.7);
      display: flex;
      align-items: center;
      justify-content: center;
      color: #e5e7eb;
      font-size: 13px;
      font-weight: 600;
      background: radial-gradient(circle at 0 0, #1e293b, #020617 60%, #111827 100%);
    }

    .cfl-main {
      flex: 1;
      background: rgba(255, 255, 255, 0.85);
      border-radius: 28px;
      padding: 18px 20px 24px;
      box-shadow: var(--cfl-shadow-soft);
      position: relative;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    body.cfl-dark .cfl-main {
      background: radial-gradient(circle at top left, #020617 0, #020617 40%, #020617 100%);
      color: #e5e7eb;
      box-shadow: 0 18px 45px rgba(0, 0, 0, 0.65);
    }

    .cfl-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 16px;
      position: relative;
      z-index: 1;
    }

    .cfl-header-left {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .cfl-title {
      font-size: 22px;
      font-weight: 700;
      letter-spacing: 0.05em;
      text-transform: uppercase;
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .cfl-title-pill {
      font-size: 11px;
      text-transform: uppercase;
      padding: 3px 9px;
      border-radius: 999px;
      background: rgba(79, 70, 229, 0.1);
      color: #4f46e5;
      border: 1px solid rgba(129, 140, 248, 0.5);
    }

    body.cfl-dark .cfl-title-pill {
      background: rgba(55, 65, 81, 0.7);
      color: #e5e7eb;
      border-color: rgba(148, 163, 184, 0.7);
    }

    .cfl-subtitle {
      font-size: 13px;
      color: var(--cfl-text-muted);
    }

    body.cfl-dark .cfl-subtitle {
      color: #9ca3af;
    }

    .cfl-header-right {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .cfl-btn-ghost,
    .cfl-btn-primary {
      font-size: 12px;
      border-radius: 999px;
      padding: 7px 14px;
      border: 1px solid rgba(148, 163, 184, 0.7);
      background: rgba(255, 255, 255, 0.8);
      color: #111827;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      transition: all var(--cfl-transition-fast);
      white-space: nowrap;
    }

    .cfl-btn-ghost:hover {
      background: #e5e7eb;
      transform: translateY(-0.5px);
    }

    body.cfl-dark .cfl-btn-ghost {
      background: rgba(15, 23, 42, 0.9);
      color: #e5e7eb;
      border-color: rgba(55, 65, 81, 1);
    }

    body.cfl-dark .cfl-btn-ghost:hover {
      background: rgba(55, 65, 81, 1);
    }

    .cfl-btn-primary {
      border: none;
      background: linear-gradient(135deg, #4f46e5, #6366f1);
      color: #f9fafb;
      box-shadow: 0 14px 30px rgba(79, 70, 229, 0.6);
    }

    .cfl-btn-primary:hover {
      transform: translateY(-1px);
      box-shadow: 0 18px 40px rgba(79, 70, 229, 0.85);
    }

    .cfl-btn-primary:disabled {
      opacity: 0.55;
      cursor: not-allowed;
      box-shadow: none;
      transform: none;
    }

    .cfl-error {
      margin-top: 8px;
      font-size: 12px;
      color: #b91c1c;
      background: #fef2f2;
      border-radius: 10px;
      padding: 6px 9px;
      border: 1px solid #fecaca;
    }

    body.cfl-dark .cfl-error {
      background: rgba(127, 29, 29, 0.4);
      color: #fecaca;
      border-color: rgba(248, 113, 113, 0.7);
    }

    .cfl-content {
      display: flex;
      flex-direction: column;
      gap: 14px;
      margin-top: 4px;
    }

    .cfl-row {
      display: grid;
      grid-template-columns: 1.4fr 1.2fr;
      gap: 14px;
    }

    .cfl-row-full {
      display: grid;
      grid-template-columns: 1.2fr 1.1fr;
      gap: 14px;
    }

    .cfl-panel {
      background: rgba(255, 255, 255, 0.95);
      border-radius: 22px;
      padding: 14px 14px 16px;
      box-shadow: var(--cfl-shadow-subtle);
      position: relative;
      overflow: hidden;
    }

    body.cfl-dark .cfl-panel {
      background: rgba(15, 23, 42, 0.95);
      box-shadow: 0 12px 40px rgba(0, 0, 0, 0.7);
      border: 1px solid rgba(31, 41, 55, 0.9);
    }

    .cfl-panel-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 10px;
    }

    .cfl-panel-title {
      font-size: 14px;
      font-weight: 600;
      letter-spacing: 0.06em;
      text-transform: uppercase;
    }

    .cfl-panel-subtitle {
      font-size: 12px;
      color: var(--cfl-text-muted);
      margin-top: 3px;
    }

    body.cfl-dark .cfl-panel-subtitle {
      color: #9ca3af;
    }

    .cfl-kpis-grid {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 10px;
      margin-top: 6px;
    }

    .cfl-kpi {
      background: linear-gradient(145deg, #f9fafb, #ffffff);
      border-radius: 18px;
      padding: 10px 10px 11px;
      border: 1px solid #e5e7eb;
      position: relative;
      overflow: hidden;
    }

    body.cfl-dark .cfl-kpi {
      background: radial-gradient(circle at top left, #111827 0, #020617 70%);
      border-color: rgba(31, 41, 55, 0.9);
    }

    .cfl-kpi-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 11px;
      color: #6b7280;
      margin-bottom: 4px;
    }

    body.cfl-dark .cfl-kpi-header {
      color: #9ca3af;
    }

    .cfl-kpi-label {
      font-weight: 500;
    }

    .cfl-kpi-pill {
      font-size: 10px;
      padding: 2px 6px;
      border-radius: 999px;
      background: rgba(16, 185, 129, 0.08);
      color: #047857;
      border: 1px solid rgba(16, 185, 129, 0.3);
    }

    .cfl-kpi-main {
      display: flex;
      align-items: baseline;
      gap: 4px;
    }

    .cfl-kpi-value {
      font-size: 20px;
      font-weight: 700;
    }

    .cfl-kpi-unit {
      font-size: 12px;
      color: #6b7280;
    }

    body.cfl-dark .cfl-kpi-unit {
      color: #9ca3af;
    }

    .cfl-kpi-footer {
      display: flex;
      align-items: center;
      gap: 6px;
      margin-top: 4px;
      font-size: 11px;
      color: #6b7280;
    }

    body.cfl-dark .cfl-kpi-footer {
      color: #9ca3af;
    }

    .cfl-kpi-trend {
      width: 18px;
      height: 18px;
      border-radius: 999px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 10px;
    }

    .cfl-kpi-trend-up {
      background: rgba(16, 185, 129, 0.12);
      color: #047857;
    }

    .cfl-kpi-trend-down {
      background: rgba(239, 68, 68, 0.12);
      color: #b91c1c;
    }

    .cfl-chart {
      position: relative;
      margin-top: 4px;
      background: radial-gradient(circle at top, #eef2ff 0, #f9fafb 40%, #f3f4f6 100%);
      border-radius: 18px;
      border: 1px solid #e5e7eb;
      padding: 10px 10px 10px;
    }

    body.cfl-dark .cfl-chart {
      background: radial-gradient(circle at top, #020617 0, #020617 40%, #020617 100%);
      border-color: rgba(31, 41, 55, 0.9);
    }

    .cfl-chart-grid {
      position: absolute;
      inset: 10px;
      background-image: linear-gradient(to right, rgba(148, 163, 184, 0.12) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(148, 163, 184, 0.12) 1px, transparent 1px);
      background-size: 24px 18px;
      border-radius: 14px;
      pointer-events: none;
    }

    .cfl-chart-inner {
      position: relative;
      z-index: 1;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .cfl-chart-line {
      display: flex;
      align-items: flex-end;
      gap: 4px;
      height: 90px;
      padding-top: 8px;
    }

    .cfl-chart-bar {
      flex: 1;
      border-radius: 999px;
      background: linear-gradient(180deg, #4f46e5, #818cf8);
      box-shadow: 0 6px 16px rgba(79, 70, 229, 0.6);
    }

    body.cfl-dark .cfl-chart-bar {
      background: linear-gradient(180deg, #6366f1, #4f46e5);
    }

    .cfl-chart-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 11px;
      color: #6b7280;
      margin-top: 2px;
    }

    body.cfl-dark .cfl-chart-footer {
      color: #9ca3af;
    }

    .cfl-chart-legend {
      display: flex;
      align-items: center;
      gap: 6px;
    }

    .cfl-dot-primary,
    .cfl-dot-muted {
      width: 8px;
      height: 8px;
      border-radius: 999px;
    }

    .cfl-dot-primary {
      background: #4f46e5;
    }

    .cfl-dot-muted {
      background: #9ca3af;
    }

    .cfl-list {
      margin-top: 6px;
      border-radius: 16px;
      border: 1px solid #e5e7eb;
      background: rgba(249, 250, 251, 0.8);
      overflow: hidden;
      display: flex;
      flex-direction: column;
      max-height: 270px;
    }

    body.cfl-dark .cfl-list {
      background: rgba(15, 23, 42, 0.95);
      border-color: rgba(31, 41, 55, 0.9);
    }

    .cfl-list-header,
    .cfl-list-row {
      display: grid;
      grid-template-columns: 2fr 0.8fr 0.8fr 1fr;
      gap: 8px;
      font-size: 12px;
      padding: 8px 10px;
      align-items: center;
    }

    .cfl-list-header {
      font-size: 11px;
      text-transform: uppercase;
      letter-spacing: 0.09em;
      color: #6b7280;
      border-bottom: 1px solid #e5e7eb;
    }

    body.cfl-dark .cfl-list-header {
      color: #9ca3af;
      border-color: rgba(31, 41, 55, 0.9);
    }

    .cfl-scroll {
      overflow-y: auto;
      max-height: 215px;
    }

    .cfl-list-row {
      cursor: pointer;
      transition: all var(--cfl-transition-fast);
    }

    .cfl-list-row:nth-child(odd) {
      background: rgba(255, 255, 255, 0.4);
    }

    body.cfl-dark .cfl-list-row:nth-child(odd) {
      background: rgba(15, 23, 42, 0.95);
    }

    .cfl-list-row:hover {
      background: rgba(79, 70, 229, 0.07);
      transform: translateY(-0.5px);
    }

    body.cfl-dark .cfl-list-row:hover {
      background: rgba(79, 70, 229, 0.2);
    }

    .cfl-row-selected {
      background: rgba(79, 70, 229, 0.1) !important;
      box-shadow: inset 0 0 0 1px rgba(79, 70, 229, 0.5);
    }

    body.cfl-dark .cfl-row-selected {
      background: rgba(59, 130, 246, 0.25) !important;
    }

    .cfl-client-cell {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .cfl-client-avatar {
      width: 26px;
      height: 26px;
      border-radius: 999px;
      background: radial-gradient(circle at 0 0, #4f46e5, #1e3a8a 50%, #020617 100%);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 11px;
      color: #e5e7eb;
      font-weight: 600;
    }

    .cfl-import-zone {
      margin-top: 8px;
      border-radius: 16px;
      border: 1px dashed #cbd5f5;
      background: rgba(239, 246, 255, 0.8);
      padding: 16px 14px;
      text-align: center;
      cursor: pointer;
      position: relative;
      overflow: hidden;
      transition: all var(--cfl-transition-fast);
    }

    .cfl-import-zone:hover {
      border-style: solid;
      border-color: #4f46e5;
      background: linear-gradient(135deg, #eef2ff, #e0ecff);
      transform: translateY(-0.5px);
      box-shadow: 0 16px 30px rgba(129, 140, 248, 0.35);
    }

    body.cfl-dark .cfl-import-zone {
      background: rgba(15, 23, 42, 0.9);
      border-color: rgba(55, 65, 81, 1);
    }

    body.cfl-dark .cfl-import-zone:hover {
      background: rgba(15, 23, 42, 0.9);
      border-color: #4f46e5;
    }

    .cfl-import-icon {
      font-size: 22px;
      margin-bottom: 6px;
    }

    .cfl-import-title {
      font-size: 13px;
      font-weight: 600;
    }

    .cfl-import-subtitle {
      font-size: 12px;
      color: #6b7280;
      margin-top: 2px;
    }

    body.cfl-dark .cfl-import-subtitle {
      color: #9ca3af;
    }

    .cfl-link {
      color: #4f46e5;
      text-decoration: underline;
      text-underline-offset: 2px;
      cursor: pointer;
    }

    .cfl-import-hint {
      margin-top: 6px;
      font-size: 11px;
      color: #6b7280;
    }

    body.cfl-dark .cfl-import-hint {
      color: #9ca3af;
    }

    .cfl-import-footer {
      margin-top: 8px;
      display: flex;
      justify-content: space-between;
      font-size: 11px;
      color: #6b7280;
    }

    body.cfl-dark .cfl-import-footer {
      color: #9ca3af;
    }

    .cfl-pill-soft {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      padding: 3px 8px;
      border-radius: 999px;
      background: rgba(79, 70, 229, 0.08);
      color: #4f46e5;
      border: 1px solid rgba(129, 140, 248, 0.5);
      font-size: 11px;
    }

    body.cfl-dark .cfl-pill-soft {
      background: rgba(55, 65, 81, 0.85);
      color: #e5e7eb;
      border-color: rgba(148, 163, 184, 0.7);
    }

    .cfl-pill-soft-dot {
      width: 6px;
      height: 6px;
      border-radius: 999px;
      background: #22c55e;
      box-shadow: 0 0 0 3px rgba(34, 197, 94, 0.35);
    }

    .cfl-client-detail-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-top: 4px;
      margin-bottom: 8px;
    }

    .cfl-client-detail-name {
      font-size: 15px;
      font-weight: 600;
    }

    .cfl-client-detail-badge {
      font-size: 11px;
      padding: 4px 9px;
      border-radius: 999px;
      background: rgba(79, 70, 229, 0.08);
      color: #4f46e5;
      border: 1px solid rgba(129, 140, 248, 0.4);
    }

    body.cfl-dark .cfl-client-detail-badge {
      background: rgba(30, 64, 175, 0.6);
      color: #e5e7eb;
      border-color: rgba(129, 140, 248, 0.9);
    }

    .cfl-client-block {
      border-radius: 14px;
      padding: 8px 9px;
      background: #f9fafb;
      border: 1px solid #e5e7eb;
    }

    body.cfl-dark .cfl-client-block {
      background: rgba(15, 23, 42, 0.95);
      border-color: rgba(31, 41, 55, 0.9);
    }

    .cfl-client-block h4 {
      font-size: 11px;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: #6b7280;
      margin-bottom: 2px;
    }

    body.cfl-dark .cfl-client-block h4 {
      color: #9ca3af;
    }

    .cfl-client-block p {
      margin: 0;
      font-size: 13px;
      font-weight: 500;
    }

    .cfl-table-small {
      width: 100%;
      border-collapse: collapse;
      font-size: 11px;
    }

    .cfl-table-small th,
    .cfl-table-small td {
      padding: 6px 8px;
      border-bottom: 1px solid #e5e7eb;
      text-align: left;
    }

    body.cfl-dark .cfl-table-small th,
    body.cfl-dark .cfl-table-small td {
      border-color: rgba(31, 41, 55, 0.9);
    }

    .cfl-table-small th {
      font-size: 10px;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: #6b7280;
    }

    body.cfl-dark .cfl-table-small th {
      color: #9ca3af;
    }

    .cfl-loading-overlay {
      position: absolute;
      inset: 0;
      background: radial-gradient(circle at top, rgba(15, 23, 42, 0.32) 0, rgba(15, 23, 42, 0.9) 70%);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 30;
    }

    .cfl-loading-box {
      background: rgba(15, 23, 42, 0.95);
      border-radius: 16px;
      padding: 14px 16px;
      color: #e5e7eb;
      font-size: 13px;
      display: inline-flex;
      align-items: center;
      gap: 10px;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.9);
    }

    .cfl-spinner {
      width: 18px;
      height: 18px;
      border-radius: 999px;
      border: 3px solid rgba(148, 163, 184, 0.4);
      border-top-color: #4f46e5;
      animation: cfl-spin 0.85s linear infinite;
    }

    @keyframes cfl-spin {
      to {
        transform: rotate(360deg);
      }
    }

    @media (max-width: 1100px) {
      .cfl-shell {
        padding: 10px;
      }

      .cfl-row,
      .cfl-row-full {
        grid-template-columns: 1fr;
      }

      .cfl-sidebar {
        display: none;
      }
    }
  `;
  document.head.appendChild(style);
}

// Transforme les KPI backend en objets pour l'UI
const buildKpis = (kpi) => {
  if (!kpi) return [];

  return [
    {
      label: "Cashflow actuel",
      value: kpi.cashflow.toLocaleString("fr-FR"),
      unit: "€",
      trendType: kpi.cashflow >= 0 ? "up" : "down",
      note: "basé sur tes factures",
    },
    {
      label: "Revenus du mois",
      value: kpi.revenus_mois.toLocaleString("fr-FR"),
      unit: "€",
      trendType: "up",
      note: "factures payées",
    },
    {
      label: "Dépenses du mois",
      value: kpi.depenses_mois.toLocaleString("fr-FR"),
      unit: "€",
      trendType: "down",
      note: "factures négatives",
    },
    {
      label: "Score santé",
      value: kpi.score_sante,
      unit: "/100",
      trendType: kpi.score_sante >= 50 ? "up" : "down",
      note: "score global",
    },
  ];
};

const mockMonthsHeights = [50, 70, 40, 85, 65, 95, 80, 72, 60, 88, 77, 92];

export default function CashFlowLensDashboard({
  loading,
  erreur,
  csvErrors,
  handleFileChange,
  analyserFactures,
  clearCSV,
  factures,
  aucuneDonnee,
  classement,
  selectedClient,
  setSelectedClient,
  clientInfo,
  facturesClient,
  kpi,
}) {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    injectCashFlowLensStyles();
  }, []);

  useEffect(() => {
    if (darkMode) document.body.classList.add("cfl-dark");
    else document.body.classList.remove("cfl-dark");
  }, [darkMode]);

  const hasClassement = classement && classement.length > 0;

  const clientInitials = clientInfo
    ? clientInfo.client
        .split(" ")
        .map((w) => w[0])
        .join("")
        .toUpperCase()
        .slice(0, 3)
    : "CF";

  const kpis = buildKpis(kpi);

  const facturesClientOrEmpty = !aucuneDonnee && selectedClient
    ? facturesClient
    : [];

  return (
    <div className="cfl-root">
      <div className="cfl-shell">
        <aside className="cfl-sidebar">
          <div className="cfl-sidebar-top">
            <div className="cfl-logo">CF</div>

            <nav className="cfl-nav">
              <button className="cfl-nav-item cfl-nav-active">
                <span>⌁</span>
                <div className="cfl-nav-tooltip">Dashboard</div>
              </button>
              <button className="cfl-nav-item">
                <span>👥</span>
                <div className="cfl-nav-tooltip">Clients</div>
              </button>
              <button className="cfl-nav-item">
                <span>⎇</span>
                <div className="cfl-nav-tooltip">Transactions</div>
              </button>
              <button className="cfl-nav-item">
                <span>⤓</span>
                <div className="cfl-nav-tooltip">Import</div>
              </button>
              <button className="cfl-nav-item">
                <span>⚙︎</span>
                <div className="cfl-nav-tooltip">Paramètres</div>
              </button>
            </nav>
          </div>

          <div className="cfl-sidebar-bottom">
            <button className="cfl-nav-item">
              <span>?</span>
              <div className="cfl-nav-tooltip">Aide</div>
            </button>
            <div className="cfl-avatar">{clientInitials}</div>
          </div>
        </aside>

        <main className="cfl-main">
          {loading && (
            <div className="cfl-loading-overlay">
              <div className="cfl-loading-box">
                <div className="cfl-spinner" />
                <div>Analyse en cours…</div>
              </div>
            </div>
          )}

          <header className="cfl-header">
            <div className="cfl-header-left">
              <div className="cfl-title">
                CashFlowLens
                <span className="cfl-title-pill">Freelance finance</span>
              </div>
              <div className="cfl-subtitle">
                Analyse intelligente de ton cashflow et de tes clients.
              </div>

              {erreur && <div className="cfl-error">{erreur}</div>}

              {csvErrors && csvErrors.length > 0 && (
                <div className="cfl-error">
                  <strong>Problèmes CSV :</strong>
                  <ul style={{ margin: 0, paddingLeft: 16 }}>
                    {csvErrors.map((e, i) => (
                      <li key={i}>{e}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="cfl-header-right">
              <button
                className="cfl-btn-ghost"
                type="button"
                onClick={() => setDarkMode((prev) => !prev)}
              >
                {darkMode ? "☀ Mode clair" : "☾ Mode sombre"}
              </button>

              <label className="cfl-btn-ghost" style={{ cursor: "pointer" }}>
                ⤓ Importer CSV
                <input
                  type="file"
                  accept=".csv"
                  onChange={handleFileChange}
                  style={{ display: "none" }}
                />
              </label>

              <button
                className="cfl-btn-ghost"
                type="button"
                onClick={clearCSV}
              >
                🗑 Clear CSV
              </button>

              <button
                className="cfl-btn-primary"
                type="button"
                onClick={analyserFactures}
                disabled={factures.length === 0 || loading}
              >
                <span>🚀</span>
                Analyser
              </button>
            </div>
          </header>

          <section className="cfl-content">
            <div className="cfl-row">
              <section className="cfl-panel">
                <div className="cfl-panel-header">
                  <div>
                    <div className="cfl-panel-title">Santé de ton activité</div>
                    <div className="cfl-panel-subtitle">
                      KPI calculés automatiquement par ton backend.
                    </div>
                  </div>
                </div>

                {kpis.length === 0 ? (
                  <div className="cfl-panel-subtitle">
                    Importer un fichier CSV puis lancer l’analyse pour voir tes indicateurs.
                  </div>
                ) : (
                  <div className="cfl-kpis-grid">
                    {kpis.map((item) => (
                      <article className="cfl-kpi" key={item.label}>
                        <div className="cfl-kpi-header">
                          <div className="cfl-kpi-label">{item.label}</div>
                          <div className="cfl-kpi-pill">Live</div>
                        </div>
                        <div className="cfl-kpi-main">
                          <div className="cfl-kpi-value">{item.value}</div>
                          <div className="cfl-kpi-unit">{item.unit}</div>
                        </div>
                        <div className="cfl-kpi-footer">
                          <div
                            className={
                              "cfl-kpi-trend " +
                              (item.trendType === "up"
                                ? "cfl-kpi-trend-up"
                                : "cfl-kpi-trend-down")
                            }
                          >
                            {item.trendType === "up" ? "↑" : "↓"}
                          </div>
                          <div>{item.note}</div>
                        </div>
                      </article>
                    ))}
                  </div>
                )}
              </section>

              <section className="cfl-panel">
                <div className="cfl-panel-header">
                  <div>
                    <div className="cfl-panel-title">Évolution du cashflow</div>
                    <div className="cfl-panel-subtitle">
                      Graphique illustratif (non connecté aux données réelles).
                    </div>
                  </div>
                </div>

                <div className="cfl-chart">
                  <div className="cfl-chart-grid" />
                  <div className="cfl-chart-inner">
                    <div className="cfl-chart-line">
                      {mockMonthsHeights.map((height, idx) => (
                        <div
                          key={idx}
                          className="cfl-chart-bar"
                          style={{ height: `${height}%` }}
                        />
                      ))}
                    </div>
                    <div className="cfl-chart-footer">
                      <div className="cfl-chart-legend">
                        <div className="cfl-dot-primary" />
                        Cashflow net
                        <div className="cfl-dot-muted" />
                        Dépenses récurrentes
                      </div>
                      <div>Exemple sur 12 mois</div>
                    </div>
                  </div>
                </div>
              </section>
            </div>

            <div className="cfl-row-full">
              <section className="cfl-panel">
                <div className="cfl-panel-header">
                  <div>
                    <div className="cfl-panel-title">Clients classés par risque</div>
                    <div className="cfl-panel-subtitle">
                      Classement généré automatiquement par ton backend.
                    </div>
                  </div>
                </div>

                {!hasClassement ? (
                  <div className="cfl-panel-subtitle">
                    Aucune analyse pour l’instant. Importer un CSV puis cliquer sur
                    <strong> Analyser</strong>.
                  </div>
                ) : (
                  <div className="cfl-list">
                    <div className="cfl-list-header">
                      <div>Client</div>
                      <div>Score</div>
                      <div>Visuel</div>
                      <div>Projection 30j</div>
                    </div>
                    <div className="cfl-scroll">
                      {classement.map((c) => {
                        const isSelected = c.client === selectedClient;
                        const initials = c.client
                          .split(" ")
                          .map((w) => w[0])
                          .join("")
                          .toUpperCase()
                          .slice(0, 3);

                        const isCurrentClient =
                          clientInfo && clientInfo.client === c.client;

                        return (
                          <div
                            key={c.client}
                            className={
                              "cfl-list-row" +
                              (isSelected ? " cfl-row-selected" : "")
                            }
                            onClick={() => setSelectedClient(c.client)}
                          >
                            <div className="cfl-client-cell">
                              <div className="cfl-client-avatar">{initials}</div>
                              <div style={{ fontSize: 13, fontWeight: 500 }}>
                                {c.client}
                              </div>
                            </div>
                            <div>{c.score_risque}</div>
                            <div>{c.score_visuel}</div>
                            <div style={{ textAlign: "right", fontWeight: 600 }}>
                              {isCurrentClient
                                ? `${Math.round(clientInfo.projection_30j)} €`
                                : "—"}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </section>

              <section className="cfl-panel">
                <div className="cfl-panel-header">
                  <div>
                    <div className="cfl-panel-title">Import de données</div>
                    <div className="cfl-panel-subtitle">
                      Dépose un fichier CSV contenant tes factures.
                    </div>
                  </div>
                </div>

                <label className="cfl-import-zone">
                  <div className="cfl-import-icon">⤓</div>
                  <div className="cfl-import-title">
                    Dépose ton fichier ici pour commencer
                  </div>
                  <div className="cfl-import-subtitle">
                    Glisse ton fichier ou{" "}
                    <span className="cfl-link">parcours tes documents</span>.
                  </div>
                  <div className="cfl-import-hint">
                    Format supporté : <strong>CSV</strong>
                  </div>

                  <input
                    type="file"
                    accept=".csv"
                    onChange={handleFileChange}
                    style={{
                      position: "absolute",
                      inset: 0,
                      opacity: 0,
                      cursor: "pointer",
                    }}
                  />
                </label>

                <div className="cfl-import-footer">
                  <div>
                    <span className="cfl-pill-soft">
                      <span className="cfl-pill-soft-dot" />
                      {factures.length === 0
                        ? "Étape 1 : Import"
                        : "Étape 2 : Prêt à analyser"}
                    </span>
                  </div>
                  <div>
                    {factures.length === 0
                      ? "Aucun fichier chargé"
                      : `${factures.length} lignes importées`}
                  </div>
                </div>
              </section>
            </div>

            <section className="cfl-panel">
              <div className="cfl-panel-header">
                <div>
                  <div className="cfl-panel-title">Détail du client</div>
                  <div className="cfl-panel-subtitle">
                    Analyse détaillée générée par ton backend.
                  </div>
                </div>
              </div>

              {!clientInfo ? (
                <div className="cfl-panel-subtitle">
                  Aucun client sélectionné. Clique sur un client dans le classement.
                </div>
              ) : (
                <>
                  <div className="cfl-client-detail-header">
                    <div>
                      <div className="cfl-client-detail-name">
                        {clientInfo.client}
                      </div>
                      <div style={{ fontSize: 13, color: "#6b7280" }}>
                        Factures à payer :{" "}
                        <strong>{clientInfo.nb_facture_a_payer}</strong> · Projection{" "}
                        <strong>{Math.round(clientInfo.projection_30j)} €</strong>
                      </div>
                    </div>
                    <div className="cfl-client-detail-badge">
                      {clientInfo.score_visuel} · {clientInfo.score_risque}
                    </div>
                  </div>

                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
                      gap: 10,
                      marginTop: 10,
                    }}
                  >
                    <div className="cfl-client-block">
                      <h4>Projection 30 jours</h4>
                      <p>{Math.round(clientInfo.projection_30j)} €</p>
                    </div>
                    <div className="cfl-client-block">
                      <h4>Factures à payer</h4>
                      <p>{clientInfo.nb_facture_a_payer}</p>
                    </div>
                    <div className="cfl-client-block">
                      <h4>Jours sans réponse</h4>
                      <p>{clientInfo.jours_sans_reponse}</p>
                    </div>
                  </div>

                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                      gap: 10,
                      marginTop: 10,
                    }}
                  >
                    <div className="cfl-client-block">
                      <h4>Explication du risque</h4>
                      <p>{clientInfo.explication_du_risque}</p>
                    </div>

                    <div className="cfl-client-block">
                      <h4>Recommandation</h4>
                      <p>{clientInfo.recommandation}</p>
                    </div>
                  </div>

                  <div style={{ marginTop: 12 }}>
                    <div
                      style={{
                        fontSize: 11,
                        textTransform: "uppercase",
                        letterSpacing: "0.12em",
                        color: "#9ca3af",
                        marginBottom: 6,
                      }}
                    >
                      Factures du client
                    </div>
                    <div className="cfl-scroll">
                      <table className="cfl-table-small">
                        <thead>
                          <tr>
                            <th>ID</th>
                            <th>Montant</th>
                            <th>À payer</th>
                            <th>Retard</th>
                            <th>Échéance</th>
                          </tr>
                        </thead>
                        <tbody>
                          {facturesClientOrEmpty.map((f) => (
                            <tr key={f.facture_id}>
                              <td>{f.facture_id}</td>
                              <td>{f.montant} €</td>
                              <td>{f.facture_a_payer ? "Oui" : "Non"}</td>
                              <td>{f.retard ? "Oui" : "Non"}</td>
                              <td>{f.date_echeance}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </>
              )}
            </section>
          </section>
        </main>
      </div>
    </div>
  );
}