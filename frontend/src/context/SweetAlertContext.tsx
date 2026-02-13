import React, { createContext, useContext, useState, useRef, ReactNode } from 'react';
import { View, Text, TouchableOpacity, Modal, Animated, Easing, Pressable } from 'react-native';
import { CheckCircle2, XCircle, AlertTriangle, Info, LucideIcon } from 'lucide-react-native';

type AlertType = 'success' | 'error' | 'warning' | 'info';

interface SweetAlertOptions {
  title: string;
  text?: string;
  icon?: AlertType;
  confirmButtonText?: string;
  showCancelButton?: boolean;
  cancelButtonText?: string;
  background?: string;
  onConfirm?: () => void;
  onCancel?: () => void;
}

interface SweetAlertContextData {
  fire: (options: SweetAlertOptions) => Promise<boolean>;
  close: (result?: boolean) => void;
}

const SweetAlertContext = createContext<SweetAlertContextData | undefined>(undefined);

export const useSweetAlert = () => {
  const context = useContext(SweetAlertContext);
  if (!context) throw new Error('useSweetAlert must be used within a SweetAlertProvider');
  return context;
};

export const SweetAlertProvider = ({ children }: { children: ReactNode }) => {
  const [visible, setVisible] = useState(false);
  const [options, setOptions] = useState<SweetAlertOptions>({ title: '' });
  const resolveRef = useRef<((value: boolean) => void) | null>(null);
  const scaleValue = useRef(new Animated.Value(0)).current;
  const opacityValue = useRef(new Animated.Value(0)).current;

  const fire = (opts: SweetAlertOptions): Promise<boolean> => {
    return new Promise((resolve) => {
      setOptions({
        confirmButtonText: 'Confirm',
        cancelButtonText: 'Cancel',
        showCancelButton: false,
        icon: 'info',
        ...opts
      });
      setVisible(true);
      resolveRef.current = resolve;

      Animated.parallel([
        Animated.spring(scaleValue, {
          toValue: 1,
          useNativeDriver: true,
          damping: 15,
          stiffness: 150,
        }),
        Animated.timing(opacityValue, {
          toValue: 1,
          duration: 200,
          useNativeDriver: true,
        })
      ]).start();
    });
  };

  const close = (result = false) => {
    Animated.timing(scaleValue, {
      toValue: 0.8,
      duration: 150,
      useNativeDriver: true,
      easing: Easing.out(Easing.ease),
    }).start(() => {
      setVisible(false);
      if (resolveRef.current) {
        resolveRef.current(result);
        resolveRef.current = null;
      }
    });
  };

  const theme = {
    success: { color: '#10b981', bg: 'bg-emerald-50', btn: 'bg-emerald-500', icon: CheckCircle2 },
    error: { color: '#ef4444', bg: 'bg-rose-50', btn: 'bg-rose-500', icon: XCircle },
    warning: { color: '#f59e0b', bg: 'bg-amber-50', btn: 'bg-amber-500', icon: AlertTriangle },
    info: { color: '#3b82f6', bg: 'bg-blue-50', btn: 'bg-blue-600', icon: Info },
  }[options.icon || 'info'];

  const IconComponent = theme.icon;

  return (
    <SweetAlertContext.Provider value={{ fire, close }}>
      {children}
      <Modal transparent visible={visible} animationType="none">
        <View className="flex-1 justify-center items-center px-6">
          {/* Backdrop */}
          <Animated.View 
            style={{ opacity: opacityValue }}
            className="absolute inset-0 bg-slate-900/60" 
          />

          <Animated.View
            style={{
              transform: [{ scale: scaleValue }],
              backgroundColor: options.background || 'white',
            }}
            className="w-full max-w-[340px] rounded-[32px] p-8 items-center shadow-xl border border-white/20"
          >
            {/* Icon Header */}
            <View className={`mb-6 w-20 h-20 items-center justify-center rounded-full ${theme.bg}`}>
              <IconComponent size={44} color={theme.color} strokeWidth={2.5} />
            </View>

            {/* Content */}
            <View className="items-center mb-8">
              <Text className="text-xl font-bold text-slate-900 text-center mb-2 leading-7">
                {options.title}
              </Text>
              {options.text && (
                <Text className="text-slate-500 text-center text-[15px] leading-6 px-2">
                  {options.text}
                </Text>
              )}
            </View>

            {/* Buttons */}
            <View className="flex-row w-full gap-3">
              {options.showCancelButton && (
                <TouchableOpacity
                  activeOpacity={0.7}
                  onPress={() => close(false)}
                  className="flex-1 bg-slate-100 py-4 rounded-2xl items-center active:bg-slate-200"
                >
                  <Text className="text-slate-600 font-semibold text-base">
                    {options.cancelButtonText}
                  </Text>
                </TouchableOpacity>
              )}

              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => {
                  if (options.onConfirm) options.onConfirm();
                  close(true);
                }}
                className={`flex-1 ${theme.btn} py-4 rounded-2xl items-center shadow-md shadow-black/10`}
              >
                <Text className="text-white font-bold text-base">
                  {options.confirmButtonText}
                </Text>
              </TouchableOpacity>
            </View>
          </Animated.View>
        </View>
      </Modal>
    </SweetAlertContext.Provider>
  );
};