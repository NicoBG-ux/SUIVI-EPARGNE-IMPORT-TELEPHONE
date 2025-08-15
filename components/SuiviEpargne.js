import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import { Alert, Button, ScrollView, Text, TextInput, View } from 'react-native';
import CourbeEvolution from './CourbeEvolution';
import styles from './SuiviEpargneStyles';

export default function SuiviEpargne() {
  const [goal, setGoal] = useState(10000);
  const [months, setMonths] = useState(36);
  const [start, setStart] = useState('2025-09');
  const [items, setItems] = useState([]);
  const [status, setStatus] = useState('');

  const fmt = (n) => {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'EUR',
      maximumFractionDigits: 0
    }).format(n || 0);
  };

  const buildSchedule = () => {
    const newItems = [];
    for (let i = 0; i < months; i++) {
      if (items[i]) {
        newItems.push(items[i]);
      } else {
        newItems.push({ paid: 0 });
      }
    }
    setItems(newItems);
  };

  const monthLabel = (startYM, i) => {
    const [y, m] = startYM.split('-').map(Number);
    const d = new Date(y, (m - 1) + i, 1);
    return d.toLocaleDateString('fr-FR', { month: 'short', year: '2-digit' });
  };

  // Données pour le graphique
  const objectifData = Array.from({ length: months }, (_, i) => (goal / months) * (i + 1));
  const epargneData = items.map((item, i) =>
    items.slice(0, i + 1).reduce((sum, it) => sum + Number(it.paid || 0), 0)
  );
  const labels = Array.from({ length: months }, (_, i) => monthLabel(start, i));

  const getStats = () => {
    const total = items.reduce((a, b) => a + Number(b.paid || 0), 0);
    const pct = Math.min(100, (total / goal) * 100);
    return { total, pct };
  };

  const updateSettings = () => {
    buildSchedule();
    const monthlyTarget = goal / months;
    setStatus(`Objectif mis à jour. Cible mensuelle ≈ ${fmt(monthlyTarget)}`);
    setTimeout(() => setStatus(''), 3000);
  };
const saveItems = async (items) => {
  try {
    await AsyncStorage.setItem('epargne-items', JSON.stringify(items));
  } catch (e) {
    // gestion d'erreur
  }
};

const loadItems = async () => {
  try {
    const data = await AsyncStorage.getItem('epargne-items');
    if (data) setItems(JSON.parse(data));
  } catch (e) {
    // gestion d'erreur
  }
};

  const resetAmounts = () => {
    Alert.alert(
      'Confirmation',
      'Voulez-vous remettre tous les montants à zéro ?',
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Oui',
          onPress: () => {
            const newItems = items.map(() => ({ paid: 0 }));
            setItems(newItems);
            setStatus('Tous les montants ont été remis à 0.');
            setTimeout(() => setStatus(''), 3000);
          }
        }
      ]
    );
  };

  const updateAmount = (index, value) => {
    const newItems = [...items];
    newItems[index] = { paid: Number(value) || 0 };
    setItems(newItems);
    saveItems(newItems);
  };

  useEffect(() => {
    buildSchedule();
      loadItems();
  }, [months]);

  const { total, pct } = getStats();
  const monthlyTarget = goal / months;

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>📈 Suivi d'épargne</Text>
      <Text style={styles.subHeader}>
        Objectif : <Text style={styles.bold}>{fmt(goal)}</Text> en{' '}
        <Text style={styles.bold}>{months} mois</Text>
      </Text>

      {/* Graphique d'évolution */}
      <CourbeEvolution
        objectifData={objectifData}
        epargneData={epargneData}
        labels={labels}
      />

      {/* Paramètres */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Paramètres</Text>
        <View style={styles.row}>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Objectif (€)</Text>
            <TextInput
              style={styles.input}
              keyboardType="numeric"
              value={goal.toString()}
              onChangeText={(v) => setGoal(Number(v) || 0)}
            />
          </View>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Durée (mois)</Text>
            <TextInput
              style={styles.input}
              keyboardType="numeric"
              value={months.toString()}
              onChangeText={(v) => setMonths(Math.max(1, Number(v) || 1))}
            />
          </View>
        </View>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Date de départ</Text>
          <TextInput
            style={styles.input}
            value={start}
            onChangeText={setStart}
            placeholder="2025-09"
          />
        </View>
        <View style={styles.buttonRow}>
          <Button title="Mettre à jour" color="#5CC8FF" onPress={updateSettings} />
          <Button title="Réinitialiser" color="#374151" onPress={resetAmounts} />
        </View>
        {status ? <Text style={styles.status}>{status}</Text> : null}
      </View>

      {/* Statistiques */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Progression</Text>
        <View style={styles.statsRow}>
          <Text style={styles.label}>Total épargné :</Text>
          <Text style={styles.bold}>{fmt(total)}</Text>
        </View>
        <View style={styles.statsRow}>
          <Text style={styles.label}>Objectif :</Text>
          <Text style={styles.bold}>{fmt(goal)}</Text>
        </View>
        <View style={styles.statsRow}>
          <Text style={styles.label}>Progression :</Text>
          <Text style={[styles.bold, { color: '#5CC8FF' }]}>{pct.toFixed(1)}%</Text>
        </View>
        <View style={styles.statsRow}>
          <Text style={styles.label}>Cible mensuelle :</Text>
          <Text style={[styles.bold, { color: '#00bcd4' }]}>{fmt(monthlyTarget)}</Text>
        </View>
      </View>

      {/* Saisie mensuelle */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Saisie mensuelle</Text>
        {items.map((item, index) => {
          let cumReal = 0;
          for (let i = 0; i <= index; i++) {
            cumReal += Number(items[i]?.paid || 0);
          }
          const cumTarget = monthlyTarget * (index + 1);
          const gap = cumReal - cumTarget;
          return (
            <View key={index} style={styles.monthRow}>
              <View style={{ flex: 1 }}>
                <Text style={styles.bold}>{monthLabel(start, index)}</Text>
                <Text style={styles.label}>Cible: {fmt(monthlyTarget)}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.label}>Versé (€)</Text>
                <TextInput
                  style={styles.input}
                  keyboardType="numeric"
                  value={(item.paid || 0).toString()}
                  onChangeText={(v) => updateAmount(index, v)}
                />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.label}>Cumul: {fmt(cumReal)}</Text>
                <Text style={[
                  styles.gap,
                  gap >= 0 ? styles.gapPos : styles.gapNeg
                ]}>
                  {gap >= 0 ? '+' : '-'}{fmt(Math.abs(gap))}
                </Text>
              </View>
            </View>
          );
        })}
      </View>
    </ScrollView>
  );
}