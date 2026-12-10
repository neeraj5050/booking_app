import { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { BottomNav } from './components/BottomNav';
import { BookingFormScreen } from './components/BookingFormScreen';
import { ConfirmationScreen } from './components/ConfirmationScreen';
import { ContactScreen } from './components/ContactScreen';
import { ErrorBoundary } from './components/ErrorBoundary';
import { FareSummaryScreen } from './components/FareSummaryScreen';
import { HomeScreen } from './components/HomeScreen';
import { MyBookingScreen } from './components/MyBookingScreen';
import { PaymentSheet } from './components/PaymentSheet';
import { PhoneFrame } from './components/PhoneFrame';
import { PolicyModal } from './components/PolicyModal';
import { SplashScreen } from './components/SplashScreen';
import { VehicleDetailScreen } from './components/VehicleDetailScreen';
import { BUSINESS_CONFIG, VEHICLES } from './data/mockData';
import type {
  AppScreen,
  BookingDraft,
  BookingRecord,
  MainTab,
  PaymentMethod,
  Vehicle,
  VehicleCategory,
} from './types';
import { getDefaultPickupSchedule } from './utils/availability';
import { calculateFare, generateBookingCode } from './utils/fare';
import {
  loadExtraBlockedDates,
  loadSavedBookings,
  saveBookingAndBlockDates,
} from './utils/storage';

function createInitialDraft(vehicleId: string): BookingDraft {
  const schedule = getDefaultPickupSchedule();
  return {
    vehicleId,
    tripType: 'one_way',
    pickupLocation: '',
    dropLocation: '',
    startDate: schedule.startDate,
    startTime: schedule.startTime,
    endDate: schedule.endDate,
    passengers: 2,
    customerName: '',
    customerPhone: '',
    notes: '',
  };
}

export default function App() {
  const [screen, setScreen] = useState<AppScreen>('splash');
  const [selectedCategory, setSelectedCategory] = useState<VehicleCategory>('All');
  const [homeLoading, setHomeLoading] = useState(true);

  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle>(VEHICLES[0]);
  const [draft, setDraft] = useState<BookingDraft>(() => createInitialDraft(VEHICLES[0].id));
  const [confirmedBooking, setConfirmedBooking] = useState<BookingRecord | null>(null);

  const [bookings, setBookings] = useState<BookingRecord[]>(() => loadSavedBookings());
  const [extraBlockedDates, setExtraBlockedDates] = useState<Record<string, string[]>>(() =>
    loadExtraBlockedDates()
  );

  const [showPaymentSheet, setShowPaymentSheet] = useState(false);
  const [policyModal, setPolicyModal] = useState<'cancellation' | 'privacy' | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const notify = useCallback((message: string) => {
    setToastMessage(message);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const t = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(t);
  }, [toastMessage]);

  const handleSplashComplete = useCallback(() => {
    setScreen('home');
    // Show realistic loading skeleton on first Home load
    window.setTimeout(() => {
      setHomeLoading(false);
    }, 650);
  }, []);

  const fare = useMemo(
    () => calculateFare(selectedVehicle, draft, BUSINESS_CONFIG),
    [selectedVehicle, draft]
  );

  const handleSelectVehicle = useCallback((vehicle: Vehicle) => {
    setSelectedVehicle(vehicle);
    setScreen('vehicle_detail');
  }, []);

  const handleStartBooking = useCallback(() => {
    setDraft((prev) => ({
      ...createInitialDraft(selectedVehicle.id),
      customerName: prev.customerName,
      customerPhone: prev.customerPhone,
      passengers: Math.min(Math.max(1, prev.passengers || 2), selectedVehicle.seats),
    }));
    setScreen('booking_form');
  }, [selectedVehicle]);

  const handleDraftComplete = useCallback((nextDraft: BookingDraft) => {
    setDraft(nextDraft);
    setScreen('fare_summary');
  }, []);

  const handlePaymentSuccess = useCallback(
    (paymentMethod: PaymentMethod) => {
      const bookingCode = generateBookingCode();
      const computedFare = calculateFare(selectedVehicle, draft, BUSINESS_CONFIG);
      const record: BookingRecord = {
        bookingCode,
        createdAt: new Date().toISOString(),
        status: 'Confirmed',
        paymentMethod,
        vehicleId: selectedVehicle.id,
        vehicleName: selectedVehicle.name,
        vehicleCategory: selectedVehicle.category,
        vehicleImageUrl: selectedVehicle.imageUrl,
        draft,
        fare: computedFare,
      };

      const saved = saveBookingAndBlockDates(record);
      setBookings(saved.bookings);
      setExtraBlockedDates(saved.blockedDates);
      setConfirmedBooking(record);
      setShowPaymentSheet(false);
      setScreen('confirmation');
    },
    [selectedVehicle, draft]
  );

  const handleSelectTab = useCallback((tab: MainTab) => {
    setShowPaymentSheet(false);
    setPolicyModal(null);
    if (tab === 'home') setScreen('home');
    if (tab === 'my_booking') setScreen('my_booking');
    if (tab === 'contact') setScreen('contact');
  }, []);

  const activeMainTab: MainTab =
    screen === 'my_booking' ? 'my_booking' : screen === 'contact' ? 'contact' : 'home';

  const showBottomNav = screen === 'home' || screen === 'my_booking' || screen === 'contact';

  const handleResetFromError = useCallback(() => {
    setShowPaymentSheet(false);
    setPolicyModal(null);
    setScreen('home');
  }, []);

  return (
    <PhoneFrame>
      <ErrorBoundary onReset={handleResetFromError}>
        <div className="relative flex flex-1 flex-col overflow-hidden">
          <AnimatePresence mode="wait" initial={false}>
            {screen === 'splash' && (
              <SplashScreen key="splash" onComplete={handleSplashComplete} />
            )}

            {screen === 'home' && (
              <motion.div
                key="home"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-1 flex-col overflow-hidden"
              >
                <HomeScreen
                  isLoading={homeLoading}
                  selectedCategory={selectedCategory}
                  onSelectCategory={setSelectedCategory}
                  onSelectVehicle={handleSelectVehicle}
                />
              </motion.div>
            )}

            {screen === 'vehicle_detail' && (
              <motion.div
                key={`detail-${selectedVehicle.id}`}
                initial={{ opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -12 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-1 flex-col overflow-hidden"
              >
                <VehicleDetailScreen
                  vehicle={selectedVehicle}
                  bookings={bookings}
                  extraBlockedDates={extraBlockedDates}
                  onBack={() => setScreen('home')}
                  onBookNow={handleStartBooking}
                />
              </motion.div>
            )}

            {screen === 'booking_form' && (
              <motion.div
                key="booking_form"
                initial={{ opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -12 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-1 flex-col overflow-hidden"
              >
                <BookingFormScreen
                  vehicle={selectedVehicle}
                  initialDraft={draft}
                  bookings={bookings}
                  extraBlockedDates={extraBlockedDates}
                  onBack={() => setScreen('vehicle_detail')}
                  onContinue={handleDraftComplete}
                />
              </motion.div>
            )}

            {screen === 'fare_summary' && (
              <motion.div
                key="fare_summary"
                initial={{ opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -12 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-1 flex-col overflow-hidden"
              >
                <FareSummaryScreen
                  vehicle={selectedVehicle}
                  draft={draft}
                  fare={fare}
                  onBack={() => setScreen('booking_form')}
                  onOpenPolicy={() => setPolicyModal('cancellation')}
                  onProceedToPay={() => setShowPaymentSheet(true)}
                />
              </motion.div>
            )}

            {screen === 'confirmation' && confirmedBooking && (
              <motion.div
                key={`confirm-${confirmedBooking.bookingCode}`}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-1 flex-col overflow-hidden"
              >
                <ConfirmationScreen
                  booking={confirmedBooking}
                  onBackHome={() => setScreen('home')}
                  onNotify={notify}
                />
              </motion.div>
            )}

            {screen === 'my_booking' && (
              <motion.div
                key="my_booking"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-1 flex-col overflow-hidden"
              >
                <MyBookingScreen
                  bookings={bookings}
                  onBrowseVehicles={() => setScreen('home')}
                  onNotify={notify}
                />
              </motion.div>
            )}

            {screen === 'contact' && (
              <motion.div
                key="contact"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-1 flex-col overflow-hidden"
              >
                <ContactScreen onOpenPrivacyPolicy={() => setPolicyModal('privacy')} />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Bottom Navigation Bar (only on top-level tabs) */}
          {showBottomNav && (
            <BottomNav
              activeTab={activeMainTab}
              bookingCount={bookings.length}
              onSelectTab={handleSelectTab}
            />
          )}

          {/* Simulated Razorpay Payment Bottom Sheet */}
          <AnimatePresence>
            {showPaymentSheet && (
              <PaymentSheet
                amount={fare.advance}
                customerPhone={draft.customerPhone}
                onClose={() => setShowPaymentSheet(false)}
                onSuccess={handlePaymentSuccess}
              />
            )}
          </AnimatePresence>

          {/* Policy Viewer Modal */}
          <AnimatePresence>
            {policyModal && (
              <PolicyModal mode={policyModal} onClose={() => setPolicyModal(null)} />
            )}
          </AnimatePresence>

          {/* Lightweight Toast Notification */}
          <AnimatePresence>
            {toastMessage && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 12 }}
                transition={{ duration: 0.18 }}
                role="status"
                aria-live="polite"
                className="pointer-events-none absolute right-4 bottom-20 left-4 z-50 flex justify-center"
              >
                <div className="rounded-xl bg-slate-900/95 px-4 py-2.5 text-center text-xs font-semibold text-white shadow-lg">
                  {toastMessage}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </ErrorBoundary>
    </PhoneFrame>
  );
}
