import React, { useState, useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, FlatList, Modal, TextInput, ScrollView, Animated } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';

// Logic & Components
import { useHomeLogic } from '../hooks/useHomeLogic';
import { homeStyles as styles } from '../styles/homeStyles';
import { colors } from '../styles/colors';
import Card from '../components/Card';
import AppButton from '../components/AppButton';

export default function HomeScreen() {
  const {
    timeLeft, initialTime, isActive, focusLoss, mode,
    category, categories, timeOptions, setCategory,
    toggleTimer, resetTimer, changeDuration, saveCurrentSession,
    addCategory, addTimer, deleteItem
  } = useHomeLogic();

  // Modal State (View only state)
  const [modalVisible, setModalVisible] = useState(false);
  const [modalType, setModalType] = useState('category');
  const [inputText, setInputText] = useState('');
  const [selectorVisible, setSelectorVisible] = useState(false);
  const [selectorType, setSelectorType] = useState('category');
  const pulse = useRef(new Animated.Value(0)).current;
  const pulseLoop = useRef(null);

  const handleStart = () => {
    if (!isActive) toggleTimer();
  };

  const handlePause = () => {
    if (isActive) toggleTimer();
  };

  const formatTime = (s) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m}:${sec < 10 ? '0' : ''}${sec}`;
  };

  useEffect(() => {
    if (isActive) {
      pulseLoop.current = Animated.loop(
        Animated.sequence([
          Animated.timing(pulse, { toValue: 1, duration: 1200, useNativeDriver: true }),
          Animated.timing(pulse, { toValue: 0, duration: 1200, useNativeDriver: true }),
        ])
      );
      pulseLoop.current.start();
    } else {
      pulseLoop.current?.stop();
      pulse.setValue(0);
    }
    return () => pulseLoop.current?.stop();
  }, [isActive]);

  const handleAdd = () => {
    if (!inputText.trim()) return;
    if (modalType === 'category') addCategory(inputText.trim());
    else addTimer(parseInt(inputText));
    setModalVisible(false); setInputText('');
  };

  const openSelector = (type) => {
    setSelectorType(type);
    setSelectorVisible(true);
  };

  const progress = initialTime ? Math.min(1, Math.max(0, (initialTime - timeLeft) / initialTime)) : 0;
  const pulseScale = pulse.interpolate({ inputRange: [0, 1], outputRange: [1, 1.1] });
  const pulseOpacity = pulse.interpolate({ inputRange: [0, 1], outputRange: [0.15, 0.35] });

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        <Text style={styles.header}>Deep Focus</Text>
        <Text style={styles.subtitle}>Stay focused, track distractions.</Text>

        {/* Category Grid Selector */}
        <View style={styles.gridContainer}>
          <Text style={styles.gridLabel}>Category</Text>
          <View style={styles.gridRow}>
            {categories.map((c, i) => (
              <TouchableOpacity 
                key={i} 
                style={[styles.gridItem, c === category && styles.gridItemActive]} 
                onPress={() => { if(mode==='idle') setCategory(c); }}
              >
                <Text style={[styles.gridText, c === category && styles.gridTextActive]}>{c}</Text>
              </TouchableOpacity>
            ))}
            {categories.length < 6 && (
              <TouchableOpacity 
                style={[styles.gridItem, styles.addGridItem]} 
                onPress={() => { setModalType('category'); setModalVisible(true); }}
              >
                <Ionicons name="add" size={18} color={colors.accent} />
              </TouchableOpacity>
            )}
          </View>
        </View>

        {/* Timer Display */}
        <View style={styles.timerContainer}>
          <View style={styles.timerOuter}>
            <View style={[styles.timerCircle, isActive && styles.timerCircleActive]}>
              <Text style={styles.timerText}>{formatTime(timeLeft)}</Text>
              <Text style={styles.statusText}>{mode === 'running' ? 'RUNNING' : (mode === 'idle' ? 'READY' : 'PAUSED')}</Text>
            </View>
          </View>
          <View style={styles.progressWrap}>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: `${progress * 100}%` }]} />
            </View>
            <Text style={styles.progressLabel}>{Math.round(progress * 100)}% complete</Text>
          </View>
        </View>

        {/* Time Picker Grid - only show when idle */}
        {mode === 'idle' && (
          <View style={styles.gridContainer}>
            <Text style={styles.gridLabel}>Duration</Text>
            <View style={styles.gridRow}>
              {timeOptions.map((t, i) => (
                <TouchableOpacity 
                  key={i} 
                  style={[styles.gridItem, initialTime === t*60 && styles.gridItemActive]} 
                  onPress={() => changeDuration(t)}
                >
                  <Text style={[styles.gridText, initialTime === t*60 && styles.gridTextActive]}>{t}m</Text>
                </TouchableOpacity>
              ))}
              {timeOptions.length < 6 && (
                <TouchableOpacity 
                  style={[styles.gridItem, styles.addGridItem]} 
                  onPress={() => { setModalType('timer'); setModalVisible(true); }}
                >
                  <Ionicons name="add" size={18} color={colors.accent} />
                </TouchableOpacity>
              )}
            </View>
          </View>
        )}

        {/* Stats (only show on pause) */}
        {mode === 'paused' && (
          <View style={styles.statsRow}>
            <View style={styles.statBadge}>
              <Ionicons name="alert-circle-outline" size={18} color={colors.background} />
              <Text style={styles.statLabel}>Dikkat Dağınıklığı</Text>
            </View>
            <View style={styles.statChip}>
              <Text style={styles.statChipText}>{focusLoss}</Text>
            </View>
          </View>
        )}

        <View style={{height:60}} />

        {/* Summary Modal when session completes */}
        <Modal visible={mode === 'summary'} transparent animationType="fade">
          <View style={styles.summaryOverlay}>
            <View style={styles.summaryContent}>
              <Text style={styles.summaryTitle}>Session Complete</Text>
              <View style={styles.divider} />
              <View style={styles.summaryRow}><Text style={styles.summaryLabel}>Category</Text><Text style={styles.summaryValue}>{category}</Text></View>
              <View style={styles.summaryRow}><Text style={styles.summaryLabel}>Time</Text><Text style={styles.summaryValue}>{formatTime(initialTime)}</Text></View>
              <View style={styles.summaryRow}><Text style={styles.summaryLabel}>Distractions</Text><Text style={styles.summaryValue}>{focusLoss}</Text></View>
              <View style={styles.summaryBtnRow}>
                <AppButton title="Discard" onPress={resetTimer} icon="trash-outline" color={colors.danger} outline style={{ flex: 1 }} />
                <AppButton title="Save" onPress={saveCurrentSession} icon="checkmark-circle" color={colors.success} style={{ flex: 1 }} />
              </View>
            </View>
          </View>
        </Modal>

        <View style={{height:50}} />
        
        {/* Simple Modal */}
        <Modal visible={modalVisible} transparent animationType="fade">
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>Add {modalType === 'category' ? 'Category' : 'Timer'}</Text>
              <TextInput style={styles.input} placeholder={modalType === 'category' ? "Name..." : "Minutes..."} 
                placeholderTextColor={colors.subtext}
                keyboardType={modalType === 'timer' ? 'numeric' : 'default'} onChangeText={setInputText} autoFocus />
              <View style={styles.modalBtns}>
                <TouchableOpacity onPress={() => setModalVisible(false)} style={{padding:10, marginRight:10}}><Text>Cancel</Text></TouchableOpacity>
                <AppButton title="Add" onPress={handleAdd} style={{height:40}} />
              </View>
            </View>
          </View>
        </Modal>

        {/* Selector Modal */}
        <Modal visible={selectorVisible} transparent animationType="fade">
          <View style={styles.modalOverlay}>
            <View style={styles.selectContent}>
              <Text style={styles.modalTitle}>{selectorType === 'category' ? 'Kategori Seç' : 'Süre Seç'}</Text>
              <ScrollView style={{ maxHeight: 260 }}>
                {(selectorType === 'category' ? categories : timeOptions).map((item, idx) => (
                  <TouchableOpacity
                    key={idx}
                    style={styles.optionRow}
                    onPress={() => {
                      if (selectorType === 'category') { setCategory(item); }
                      else { changeDuration(item); }
                      Haptics.selectionAsync();
                      setSelectorVisible(false);
                    }}
                    onLongPress={() => {
                      if (selectorType === 'category') deleteItem(item, 'cat', ['Study','Coding','Reading']);
                      else deleteItem(item, 'time', [15,25,45,60]);
                    }}
                    disabled={mode !== 'idle'}
                  >
                    <Text style={styles.optionText}>{selectorType === 'category' ? item : `${item} dakika`}</Text>
                    {(selectorType === 'category' ? category === item : initialTime === item*60) && (
                      <Ionicons name="checkmark-circle" size={18} color={colors.primary} />
                    )}
                  </TouchableOpacity>
                ))}

                <TouchableOpacity
                  style={[styles.optionRow, styles.optionAdd]}
                  onPress={() => { setSelectorVisible(false); setModalType(selectorType === 'category' ? 'category' : 'timer'); setModalVisible(true); }}
                  disabled={mode !== 'idle'}
                >
                  <Ionicons name="add" size={18} color={colors.accent} />
                  <Text style={[styles.optionText, { color: colors.accent }]}>Yeni ekle</Text>
                </TouchableOpacity>
              </ScrollView>
              <View style={styles.modalBtns}>
                <TouchableOpacity onPress={() => setSelectorVisible(false)} style={{padding:10, marginRight:10}}>
                  <Text style={{ color: colors.text }}>Kapat</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>
      </ScrollView>

      {/* Controls - Fixed at bottom */}
      {mode !== 'summary' && (
        <View style={styles.btnRow}>
          <AppButton title="Başlat" onPress={handleStart} icon="play" color={colors.primary} style={{ flex: 1 }} />
          <AppButton title="Duraklat" onPress={handlePause} icon="pause" color={colors.warning} style={{ flex: 1 }} />
          <TouchableOpacity style={styles.resetBtn} onPress={resetTimer}>
            <Ionicons name="refresh" size={22} color={colors.danger} />
            <Text style={styles.resetText}>Sıfırla</Text>
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
} //homepage