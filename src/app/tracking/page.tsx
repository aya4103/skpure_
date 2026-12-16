"use client";

import React, { useState } from 'react';
import {
  Search,
  Package,
  Truck,
  CheckCircle2,
  MapPin,
  Calendar,
  User,
  AlertCircle,
  ArrowRight,
  Loader2,
  ArrowLeft
} from 'lucide-react';
import { Link } from '../../components/Link';

interface ShipmentRecord {
  tracking_code?: string;
  client?: string;
  origin?: string;
  destination?: string;
  location?: string;
  eta?: string;
  status?: string;
}

interface TimelineConfig {
  percentage: number;
  barClass: string;
  badgeClass: string;
  stepIndex: number;
  label: string;
}

function getTimelineConfig(rawStatus?: string): TimelineConfig {
  const normalized = (rawStatus || '')
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

  if (normalized === 'lliurat') {
    return {
      percentage: 100,
      barClass: 'bg-[#74A57F]',
      badgeClass: 'bg-[#74A57F] text-black border border-black/15',
      stepIndex: 2,
      label: 'Lliurat'
    };
  }

  if (normalized === 'en transit') {
    return {
      percentage: 50,
      barClass: 'bg-[#077187]',
      badgeClass: 'bg-[#077187] text-white',
      stepIndex: 1,
      label: 'En trànsit'
    };
  }

  return {
    percentage: 10,
    barClass: 'bg-amber-400',
    badgeClass: 'bg-amber-100 text-amber-900 border border-amber-300',
    stepIndex: 0,
    label: rawStatus?.trim() || 'En magatzem'
  };
}

export default function TrackingPage() {
  const [trackingInput, setTrackingInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [shipment, setShipment] = useState<ShipmentRecord | null>(null);
  const [notFoundError, setNotFoundError] = useState<string | null>(null);
  const [networkError, setNetworkError] = useState<string | null>(null);

  const handleSearch = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const codi = trackingInput.trim().toUpperCase();
    if (!codi) {
      setShipment(null);
      setNetworkError(null);
      setNotFoundError('Codi no trobat. Verifica el número de seguiment de la teva comanda.');
      return;
    }

    setLoading(true);
    setShipment(null);
    setNotFoundError(null);
    setNetworkError(null);

    console.log('Cercant codi:', codi);

    try {
      const response = await fetch(
        `https://sheetdb.io/api/v1/cvu67cn76naoy/search?tracking_code=${encodeURIComponent(codi)}`
      );

      if (!response.ok) {
        throw new Error(`Error HTTP: ${response.status}`);
      }

      const data = await response.json();
      console.log('Dades rebudes:', data);

      if (!Array.isArray(data) || data.length === 0) {
        setNotFoundError('Codi no trobat. Verifica el número de seguiment de la teva comanda.');
      } else {
        setShipment(data[0] as ShipmentRecord);
      }
    } catch (error) {
      console.error('Error en la consulta de seguiment:', error);
      setNetworkError('Error connectant amb el servidor de seguiment.');
    } finally {
      setLoading(false);
    }
  };

  const timeline = shipment ? getTimelineConfig(shipment.status) : null;

  return (
    <section
      id="seguiment"
      className="min-h-[75vh] bg-white py-14 sm:py-20 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-3xl mx-auto space-y-10">
        {/* Back link to storefront */}
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#074F57] hover:text-[#077187] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Tornar a la botiga SKpure</span>
          </Link>
        </div>

        {/* Search Header & Form */}
        <div className="text-center space-y-4">
          <div className="text-xs font-bold uppercase tracking-wider text-[#074F57]">
            SKpure · Logística i Seguiment
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#074F57] font-['Outfit'] text-balance">
            Localitza el teu enviament SKpure
          </h1>

          <p className="text-sm sm:text-base text-slate-600 max-w-xl mx-auto leading-relaxed">
            Introdueix el teu codi de seguiment (ex: TRK-001) per consultar l&apos;estat de la teva comanda
          </p>

          <form
            onSubmit={handleSearch}
            className="mt-6 max-w-xl mx-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-3"
          >
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={trackingInput}
                onChange={(e) => setTrackingInput(e.target.value)}
                placeholder="Introdueix el codi (ex: TRK-001)"
                aria-label="Codi de seguiment"
                className="w-full pl-11 pr-4 py-3.5 text-sm font-medium text-slate-900 bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-[#077187] focus:ring-2 focus:ring-[#077187]/20 uppercase placeholder:normal-case"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="px-7 py-3.5 rounded-xl bg-[#077187] hover:bg-[#055768] disabled:opacity-70 text-white text-sm font-bold transition-colors inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap shrink-0 shadow-sm"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Cercant...</span>
                </>
              ) : (
                <>
                  <span>Cercar</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        </div>

        {/* Empty Result Alert */}
        {notFoundError && (
          <div
            role="alert"
            className="rounded-2xl bg-red-50 border border-red-200 p-5 flex items-start gap-3 text-red-800 shadow-sm"
          >
            <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-bold">{notFoundError}</p>
            </div>
          </div>
        )}

        {/* Network / Server Error Alert */}
        {networkError && (
          <div
            role="alert"
            className="rounded-2xl bg-red-50 border border-red-200 p-5 flex items-start gap-3 text-red-800 shadow-sm"
          >
            <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-bold">{networkError}</p>
            </div>
          </div>
        )}

        {/* Shipment Results Card & Timeline */}
        {shipment && timeline && (
          <article className="rounded-2xl bg-white border border-slate-200 shadow-[0_8px_30px_-8px_rgba(7,79,87,0.14)] overflow-hidden">
            {/* Top Summary Banner */}
            <div className="p-6 sm:p-8 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-slate-50/70">
              <div className="space-y-1">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block">
                  Codi de seguiment
                </span>
                <div className="flex flex-wrap items-center gap-3">
                  <h2 className="text-2xl font-bold text-[#074F57] font-['Outfit'] tabular-nums">
                    {shipment.tracking_code || trackingInput.trim().toUpperCase()}
                  </h2>
                  <span
                    className={`inline-flex items-center px-3 py-1 rounded-lg text-xs font-bold ${timeline.badgeClass}`}
                  >
                    {timeline.label}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2.5 text-sm text-[#074F57]">
                <User className="w-4 h-4 text-[#077187] shrink-0" />
                <div>
                  <span className="text-xs text-slate-500 block">Client</span>
                  <span className="font-bold text-slate-900">
                    {shipment.client || 'Client SKpure'}
                  </span>
                </div>
              </div>
            </div>

            {/* Shipment Details Grid */}
            <div className="p-6 sm:p-8 space-y-8">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                {/* Origin -> Destination */}
                <div className="p-4 rounded-xl bg-white border border-slate-200 space-y-1">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block">
                    Trajecte
                  </span>
                  <p className="text-sm font-bold text-[#074F57] flex flex-wrap items-center gap-1.5">
                    <span>{shipment.origin || '—'}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#077187] shrink-0" />
                    <span>{shipment.destination || '—'}</span>
                  </p>
                </div>

                {/* Current Location */}
                <div className="p-4 rounded-xl bg-white border border-slate-200 space-y-1">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#077187]" />
                    <span>Ubicació actual</span>
                  </span>
                  <p className="text-sm font-bold text-[#074F57]">
                    {shipment.location || 'Pendent d\'actualització'}
                  </p>
                </div>

                {/* ETA */}
                <div className="p-4 rounded-xl bg-white border border-slate-200 space-y-1">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-[#077187]" />
                    <span>Data prevista d&apos;arribada</span>
                  </span>
                  <p className="text-sm font-bold text-[#074F57] tabular-nums">
                    {shipment.eta || 'Per confirmar'}
                  </p>
                </div>
              </div>

              {/* Mandatory Visual Progress Bar (Timeline) */}
              <div className="pt-2 space-y-5">
                <div className="flex items-center justify-between text-xs font-bold text-[#074F57]">
                  <span>Progrés de l&apos;enviament</span>
                  <span className="tabular-nums">{timeline.percentage}%</span>
                </div>

                {/* Progress Track */}
                <div className="w-full h-3.5 rounded-full bg-slate-100 border border-slate-200 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${timeline.barClass}`}
                    style={{ width: `${timeline.percentage}%` }}
                  />
                </div>

                {/* 3 Milestones */}
                <div className="grid grid-cols-3 gap-3 pt-1">
                  {/* Milestone 1: En magatzem */}
                  <div
                    className={`p-3 rounded-xl border text-center sm:text-left flex flex-col sm:flex-row items-center gap-2.5 ${
                      timeline.stepIndex >= 0
                        ? timeline.stepIndex === 0
                          ? 'bg-amber-50 border-amber-300 text-slate-900'
                          : 'bg-slate-50 border-slate-200 text-[#074F57]'
                        : 'bg-white border-slate-200 text-slate-400'
                    }`}
                  >
                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                        timeline.stepIndex === 0
                          ? 'bg-amber-400 text-black'
                          : timeline.stepIndex === 1
                          ? 'bg-[#077187] text-white'
                          : 'bg-[#74A57F] text-black'
                      }`}
                    >
                      <Package className="w-4 h-4" />
                    </div>
                    <span className="text-xs font-bold">En magatzem</span>
                  </div>

                  {/* Milestone 2: En trànsit */}
                  <div
                    className={`p-3 rounded-xl border text-center sm:text-left flex flex-col sm:flex-row items-center gap-2.5 ${
                      timeline.stepIndex >= 1
                        ? timeline.stepIndex === 1
                          ? 'bg-[#077187]/12 border-[#077187] text-[#074F57]'
                          : 'bg-slate-50 border-slate-200 text-[#074F57]'
                        : 'bg-white border-slate-200 text-slate-400'
                    }`}
                  >
                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                        timeline.stepIndex === 1
                          ? 'bg-[#077187] text-white'
                          : timeline.stepIndex > 1
                          ? 'bg-[#74A57F] text-black'
                          : 'bg-slate-100 text-slate-400'
                      }`}
                    >
                      <Truck className="w-4 h-4" />
                    </div>
                    <span className="text-xs font-bold">En trànsit</span>
                  </div>

                  {/* Milestone 3: Lliurat */}
                  <div
                    className={`p-3 rounded-xl border text-center sm:text-left flex flex-col sm:flex-row items-center gap-2.5 ${
                      timeline.stepIndex >= 2
                        ? 'bg-[#74A57F]/25 border-[#74A57F] text-black'
                        : 'bg-white border-slate-200 text-slate-400'
                    }`}
                  >
                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                        timeline.stepIndex >= 2
                          ? 'bg-[#74A57F] text-black border border-black/15'
                          : 'bg-slate-100 text-slate-400'
                      }`}
                    >
                      <CheckCircle2 className="w-4 h-4" />
                    </div>
                    <span className="text-xs font-bold">Lliurat</span>
                  </div>
                </div>
              </div>
            </div>
          </article>
        )}
      </div>
    </section>
  );
}
