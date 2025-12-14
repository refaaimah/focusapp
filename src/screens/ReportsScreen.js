import React, { useCallback } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Dimensions, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { BarChart, PieChart } from 'react-native-chart-kit';

import { useReportsLogic } from '../hooks/useReportsLogic';
import { useHistoryLogic } from '../hooks/useHistoryLogic';
import { reportsStyles as styles } from '../styles/reportsStyles';
import { historyStyles as hstyles } from '../styles/historyStyles';
import { colors } from '../styles/colors';
import Card from '../components/Card';

const screenWidth = Dimensions.get("window").width;
const chartConfig = {
  backgroundGradientFrom: "transparent",
  backgroundGradientTo: "transparent",
  color: (o=1)=>`rgba(168, 85, 247, ${o})`,
  strokeWidth: 2,
  barPercentage: 0.6,
  decimalPlaces: 0,
  labelColor: (o=1)=>`rgba(146, 157, 180, ${o})`,
  fillShadowGradientFrom: 'rgba(34, 211, 238, 0.7)',
  fillShadowGradientTo: 'rgba(34, 211, 238, 0.2)',
};

export default function ReportsScreen() {
  const { viewMode, setViewMode, stats, pieData, barData, barLabels } = useReportsLogic();
  const { sessions, grouped, totals, handleClearData, handleSeedDemo, loading, refresh } = useHistoryLogic();

  // Refresh data when screen comes into focus
  useFocusEffect(
    useCallback(() => {
      if (refresh) refresh();
    }, [refresh])
  );

  const fmtTime = (s) => { const m = Math.floor(s/60); const sec = s%60; return m===0 ? `${sec}s` : `${m}m ${sec}s`; };
  const fmtDate = (d) => { const date = new Date(d); return `${date.toLocaleDateString()} ${date.toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'})}`; };
  const fmtDay = (d) => {
    const date = new Date(d);
    const today = new Date();
    const diff = Math.floor((today - date) / (1000*60*60*24));
    if (diff === 0) return 'Today';
    if (diff === 1) return 'Yesterday';
    return date.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' });
  };
  const distTotal = pieData.reduce((a,b)=>a+b.population,0);
  const weekItems = barLabels.map((label, idx) => ({ label, value: barData[idx] || 0 }));
  const recent = sessions ? sessions.slice(0, 6) : [];

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        <View style={styles.headerRow}>
          <Text style={styles.header}>Analytics</Text>
        </View>

        <Card style={styles.optionCard}>
          {['Today', 'Total'].map((m) => (
            <TouchableOpacity key={m} style={styles.optionRow} onPress={()=>setViewMode(m)}>
              <View style={styles.optionRadio}>{viewMode === m && <View style={styles.optionDot} />}</View>
              <Text style={[styles.optionText, viewMode===m && styles.optionTextActive]}>{m}</Text>
            </TouchableOpacity>
          ))}
        </Card>

        <View style={styles.statsRow}>
          <Card style={{ flex: 1 }}><View style={{ alignItems: 'center' }}><Text style={styles.cardTitle}>Time</Text><Text style={styles.cardValue}>{fmtTime(stats.time)}</Text></View></Card>
          <Card style={{ flex: 1 }}><View style={{ alignItems: 'center' }}><Text style={styles.cardTitle}>Pauses</Text><Text style={styles.cardValue}>{stats.distractions}</Text></View></Card>
        </View>

        <View style={styles.chartContainer}>
          <Text style={styles.chartTitle}>Division</Text>
          {pieData.length > 0 ? (
            <PieChart
              data={pieData}//s
              width={screenWidth - 64}
              height={220}
              accessor="population"
              backgroundColor="transparent"
              center={[0,0]}
              chartConfig={chartConfig}
              hasLegend={true}
            />
          ) : <Text style={styles.noData}>No data yet.</Text>}
        </View>

        <View style={styles.chartContainer}>
          <Text style={styles.chartTitle}>Weekly Data</Text>
          <BarChart
            data={{ labels: barLabels, datasets: [{ data: barData }] }}
            width={screenWidth - 64}
            height={240}
            yAxisLabel=""
            yAxisSuffix="m"
            chartConfig={chartConfig}
            showValuesOnTopOfBars
            style={styles.graphStyle}
          />
        </View>

        {/* History Section */}
        <View style={styles.historySection}>
          <View style={styles.historyHeader}>
            <Text style={styles.historyTitle}>History</Text>
            <Text style={styles.historySubtitle}>Review your recent focus streaks.</Text>
          </View>

          <View style={styles.actionRow}>
            <TouchableOpacity style={[styles.actionBtn, styles.seedBtn]} onPress={handleSeedDemo} disabled={loading} activeOpacity={0.8}>
              {loading ? <ActivityIndicator size="small" color={colors.background} /> : <Ionicons name="sparkles-outline" size={18} color={colors.background} />}
              <Text style={styles.actionText}>Fill Demo Data</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.actionBtn, styles.deleteBtn]} onPress={handleClearData} disabled={loading} activeOpacity={0.8}>
              {loading ? <ActivityIndicator size="small" color={colors.background} /> : <Ionicons name="trash-outline" size={18} color={colors.background} />}
              <Text style={styles.actionText}>Delete All</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.statGrid}>
            <View style={styles.statCard}>
              <Text style={styles.statLabel}>Total Time</Text>
              <Text style={styles.statValue}>{fmtTime(totals.duration)}</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statLabel}>Sessions</Text>
              <Text style={styles.statValue}>{totals.count}</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statLabel}>Distractions</Text>
              <Text style={styles.statValue}>{totals.distractions}</Text>
            </View>
          </View>

          <View style={styles.timeline}>
            {grouped.length === 0 && (
              <Card>
                <View style={{ alignItems: 'center' }}>
                  <Text style={{ color: colors.subtext, fontWeight: '700' }}>No sessions yet.</Text>
                  <Text style={{ color: colors.subtext, marginTop: 6 }}>Start a timer to build your streak.</Text>
                </View>
              </Card>
            )}

            {grouped.map((day) => (
              <View key={day.day} style={styles.dayCard}>
                <View style={styles.dayHeader}>
                  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <Text style={styles.dayTitle}>{fmtDay(day.day)}</Text>
                    <View style={styles.badge}><Text style={styles.badgeText}>{day.items.length} logs</Text></View>
                  </View>
                  <Text style={styles.dayMeta}>{fmtTime(day.duration)} · {day.distractions} distractions</Text>
                </View>

                {day.items.map((item, idx) => (
                  <View key={idx} style={[styles.itemRow, idx === day.items.length - 1 && styles.itemRowLast]}>
                    <View style={styles.itemInfo}>
                      <Text style={styles.itemCat}>{item.category}</Text>
                      <Text style={styles.itemDate}>{fmtDate(item.date)}</Text>
                    </View>
                    <View style={{ alignItems: 'flex-end' }}>
                      <Text style={styles.itemDuration}>{Math.floor(item.duration/60) > 0 ? `${Math.floor(item.duration/60)}m ${item.duration%60}s` : `${item.duration}s`}</Text>
                      {item.focusLoss > 0 && <Text style={styles.itemLoss}>{item.focusLoss} distractions</Text>}
                    </View>
                  </View>
                ))}
              </View>
            ))}
          </View>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}