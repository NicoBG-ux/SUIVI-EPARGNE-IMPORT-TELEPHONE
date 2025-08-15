import * as shape from 'd3-shape';
import { StyleSheet, Text, View } from 'react-native';
import { Grid, LineChart, XAxis, YAxis } from 'react-native-svg-charts';

export default function CourbeEvolution({ objectifData, epargneData, labels }) {
  const months = objectifData?.length || 36;
  const objectif = objectifData || Array.from({ length: months }, (_, i) => (10000 / months) * (i + 1));
  const epargne = epargneData || Array.from({ length: months }, () => 0);
  const xLabels = labels || Array.from({ length: months }, (_, i) => {
    const d = new Date(2025, 8 + i, 1);
    return d.toLocaleDateString('fr-FR', { month: 'short', year: '2-digit' });
  });

  return (
    <View style={styles.graphCard}>
      <Text style={styles.graphTitle}>Courbe d'évolution</Text>
      <View style={{ flexDirection: 'row', height: 220 }}>
        <YAxis
          data={[...objectif, ...epargne]}
          contentInset={{ top: 20, bottom: 20 }}
          svg={{ fill: '#9CA3AF', fontSize: 12 }}
          numberOfTicks={6}
          formatLabel={(value) => `${Math.round(value / 1000)}k`}
        />
        <View style={{ flex: 1, marginLeft: 8 }}>
          <LineChart
            style={{ flex: 1 }}
            data={objectif}
            svg={{ stroke: '#5CC8FF', strokeWidth: 3, strokeDasharray: [6, 6] }}
            contentInset={{ top: 20, bottom: 20 }}
            curve={shape.curveLinear}
          >
            <Grid svg={{ stroke: '#374151' }} />
          </LineChart>
          <LineChart
            style={StyleSheet.absoluteFill}
            data={epargne}
            svg={{ stroke: '#FF7CA8', strokeWidth: 3 }}
            contentInset={{ top: 20, bottom: 20 }}
            curve={shape.curveLinear}
          />
        </View>
      </View>
      <XAxis
        style={{ marginHorizontal: -10, height: 30 }}
        data={xLabels}
        formatLabel={(value, index) => xLabels[index]}
        contentInset={{ left: 30, right: 10 }}
        svg={{ fill: '#9CA3AF', fontSize: 12, rotation: 30, originY: 10, y: 5 }}
        numberOfTicks={8}
      />
      <View style={{ flexDirection: 'row', marginTop: 12 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', marginRight: 16 }}>
          <View style={{ width: 18, height: 6, backgroundColor: '#5CC8FF', borderRadius: 3, marginRight: 6 }} />
          <Text style={{ color: '#fff', fontSize: 13 }}>Objectif cumulé</Text>
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <View style={{ width: 18, height: 6, backgroundColor: '#FF7CA8', borderRadius: 3, marginRight: 6 }} />
          <Text style={{ color: '#fff', fontSize: 13 }}>Épargne réelle cumulée</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  graphCard: { backgroundColor: '#232b3e', borderRadius: 12, padding: 12, marginBottom: 16 },
  graphTitle: { color: '#fff', fontWeight: 'bold', fontSize: 18, marginBottom: 8 },
});