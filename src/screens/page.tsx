import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet, Alert, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

const BMICalculatorApp = () => {
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [unit, setUnit] = useState('metric');
  const [bmiResult, setBmiResult] = useState<string | null>(null);
  const [bmiCategory, setBmiCategory] = useState('');
  const [showResult, setShowResult] = useState(false);

  const handleNumericInput = (text: string, setValue: (value: string) => void) => {
    const numericValue = text.replace(/[^0-9.]/g, '');
    const parts = numericValue.split('.');
    let cleanValue = parts[0];
    if (parts.length > 1) {
      cleanValue += '.' + parts.slice(1).join('');
      cleanValue = cleanValue.substring(0, cleanValue.indexOf('.') + 3);
    }
    setValue(cleanValue);
  };

  const validateInputs = () => {
    if (!height.trim() || !weight.trim()) {
      Alert.alert('ข้อผิดพลาด', 'กรุณากรอกส่วนสูงและน้ำหนัก');
      return false;
    }

    const heightNum = parseFloat(height);
    const weightNum = parseFloat(weight);

    if (isNaN(heightNum) || isNaN(weightNum)) {
      Alert.alert('ข้อผิดพลาด', 'กรุณากรอกเฉพาะตัวเลข');
      return false;
    }

    if (unit === 'metric') {
      if (heightNum < 50 || heightNum > 300) {
        Alert.alert('ข้อผิดพลาด', 'ส่วนสูงควรอยู่ระหว่าง 50-300 เซนติเมตร');
        return false;
      }
      if (weightNum < 1 || weightNum > 1000) {
        Alert.alert('ข้อผิดพลาด', 'น้ำหนักควรอยู่ระหว่าง 1-1000 กิโลกรัม');
        return false;
      }
    } else {
      if (heightNum < 20 || heightNum > 120) {
        Alert.alert('ข้อผิดพลาด', 'ส่วนสูงควรอยู่ระหว่าง 20-120 นิ้ว');
        return false;
      }
      if (weightNum < 2 || weightNum > 2200) {
        Alert.alert('ข้อผิดพลาด', 'น้ำหนักควรอยู่ระหว่าง 2-2200 ปอนด์');
        return false;
      }
    }

    return true;
  };

  const calculateBMI = () => {
    if (!validateInputs()) {
      return;
    }

    let heightInMeters, weightInKg;
    const heightNum = parseFloat(height);
    const weightNum = parseFloat(weight);
    
    if (unit === 'metric') {
      heightInMeters = heightNum / 100;
      weightInKg = weightNum;
    } else {
      heightInMeters = heightNum * 0.0254;
      weightInKg = weightNum * 0.453592;
    }

    const bmi = weightInKg / (heightInMeters * heightInMeters);
    setBmiResult(bmi.toFixed(1));
    
    if (bmi < 18.5) {
      setBmiCategory('น้ำหนักน้อย');
    } else if (bmi >= 18.5 && bmi < 25) {
      setBmiCategory('น้ำหนักปกติ');
    } else if (bmi >= 25 && bmi < 30) {
      setBmiCategory('น้ำหนักเกิน');
    } else {
      setBmiCategory('อ้วน');
    }
    
    setShowResult(true);
  };

  const resetCalculator = () => {
    setHeight('');
    setWeight('');
    setBmiResult(null);
    setBmiCategory('');
    setShowResult(false);
  };

  const getBMIColor = (bmi: number) => {
    if (bmi < 18.5) return '#3498db';
    if (bmi < 25) return '#2ecc71';
    if (bmi < 30) return '#f39c12';
    return '#e74c3c';
  };

  const getWeightRange = () => {
    if (!height) return '';
    
    const heightNum = parseFloat(height);
    if (isNaN(heightNum)) return '';
    
    let heightInMeters;
    if (unit === 'metric') {
      heightInMeters = heightNum / 100;
    } else {
      heightInMeters = heightNum * 0.0254;
    }
    
    const minWeight = 18.5 * heightInMeters * heightInMeters;
    const maxWeight = 24.9 * heightInMeters * heightInMeters;
    
    if (unit === 'metric') {
      return `${minWeight.toFixed(1)} - ${maxWeight.toFixed(1)} kg`;
    } else {
      return `${(minWeight * 2.20462).toFixed(1)} - ${(maxWeight * 2.20462).toFixed(1)} lbs`;
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>BMI Calculator</Text>
        <Text style={styles.subtitle}>คำนวณดัชนีมวลกาย</Text>
      </View>

      <View style={styles.unitContainer}>
        <TouchableOpacity
          style={[styles.unitButton, unit === 'metric' && styles.unitButtonActive]}
          onPress={() => setUnit('metric')}
        >
          <Text style={[styles.unitText, unit === 'metric' && styles.unitTextActive]}>
            เมตริก (cm/kg)
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.unitButton, unit === 'imperial' && styles.unitButtonActive]}
          onPress={() => setUnit('imperial')}
        >
          <Text style={[styles.unitText, unit === 'imperial' && styles.unitTextActive]}>
            อิมพีเรียล (in/lbs)
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.inputContainer}>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>
            ส่วนสูง ({unit === 'metric' ? 'cm' : 'inches'})
          </Text>
          <View style={styles.inputWrapper}>
            <TextInput
              style={styles.input}
              value={height}
              onChangeText={(text) => handleNumericInput(text, setHeight)}
              placeholder={unit === 'metric' ? "170" : "70"}
              keyboardType="numeric"
              maxLength={5}
              placeholderTextColor="#95a5a6"
            />
            <Text style={styles.unitLabel}>
              {unit === 'metric' ? 'cm' : 'in'}
            </Text>
          </View>
          <Text style={styles.hintText}>
            {unit === 'metric' ? 'ช่วง: 50-300 cm' : 'ช่วง: 20-120 inches'}
          </Text>
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>
            น้ำหนัก ({unit === 'metric' ? 'kg' : 'lbs'})
          </Text>
          <View style={styles.inputWrapper}>
            <TextInput
              style={styles.input}
              value={weight}
              onChangeText={(text) => handleNumericInput(text, setWeight)}
              placeholder={unit === 'metric' ? "65" : "150"}
              keyboardType="numeric"
              maxLength={6}
              placeholderTextColor="#95a5a6"
            />
            <Text style={styles.unitLabel}>
              {unit === 'metric' ? 'kg' : 'lbs'}
            </Text>
          </View>
          <Text style={styles.hintText}>
            {unit === 'metric' ? 'ช่วง: 1-1000 kg' : 'ช่วง: 2-2200 lbs'}
          </Text>
        </View>
      </View>

      <TouchableOpacity style={styles.calculateButton} onPress={calculateBMI}>
        <Text style={styles.calculateButtonText}>คำนวณ BMI</Text>
      </TouchableOpacity>

      {showResult && (
        <View style={styles.resultContainer}>
          <Text style={styles.resultTitle}>ผลลัพธ์ของคุณ</Text>
          
          <View style={[styles.bmiValueContainer, { backgroundColor: getBMIColor(parseFloat(bmiResult ?? '0')) }]}>
            <Text style={styles.bmiValue}>{bmiResult}</Text>
            <Text style={styles.bmiLabel}>BMI</Text>
            <Text style={styles.bmiCategory}>{bmiCategory}</Text>
          </View>

          <View style={styles.categoriesContainer}>
            <Text style={styles.categoriesTitle}>คำอธิบายสถานะสุขภาพ</Text>
            
            <View style={styles.categoryRow}>
              <View style={[styles.categoryColor, { backgroundColor: '#3498db' }]} />
              <Text style={styles.categoryText}>น้ำหนักน้อย: &lt; 18.5</Text>
            </View>
            
            <View style={styles.categoryRow}>
              <View style={[styles.categoryColor, { backgroundColor: '#2ecc71' }]} />
              <Text style={styles.categoryText}>น้ำหนักปกติ: 18.5 - 24.9</Text>
            </View>
            
            <View style={styles.categoryRow}>
              <View style={[styles.categoryColor, { backgroundColor: '#f39c12' }]} />
              <Text style={styles.categoryText}>น้ำหนักเกิน: 25.0 - 29.9</Text>
            </View>
            
            <View style={styles.categoryRow}>
              <View style={[styles.categoryColor, { backgroundColor: '#e74c3c' }]} />
              <Text style={styles.categoryText}>อ้วน: ≥ 30</Text>
            </View>
          </View>

          {height && (
            <View style={styles.recommendationContainer}>
              <Text style={styles.recommendationTitle}>ช่วงน้ำหนักที่เหมาะสม:</Text>
              <Text style={styles.recommendationText}>{getWeightRange()}</Text>
            </View>
          )}

          <View style={styles.tipsContainer}>
            <Text style={styles.tipsTitle}>คำแนะนำสุขภาพ</Text>
            {bmiResult && parseFloat(bmiResult) < 18.5 && (
              <Text style={styles.tipsText}>
                • ควรรับประทานอาหารให้ครบ 5 หมู่{'\n'}
                • เพิ่มโปรตีนและแคลอรี่ที่ดีต่อสุขภาพ{'\n'}
                • ปรึกษาแพทย์หรือนักโภชนาการ
              </Text>
            )}
            {bmiResult && parseFloat(bmiResult) >= 18.5 && parseFloat(bmiResult) < 25 && (
              <Text style={styles.tipsText}>
                • ยินดีด้วย! น้ำหนักของคุณอยู่ในเกณฑ์ปกติ{'\n'}
                • รักษาน้ำหนักด้วยการออกกำลังกายสม่ำเสมอ{'\n'}
                • รับประทานอาหารครบ 5 หมู่
              </Text>
            )}
            {bmiResult && parseFloat(bmiResult) >= 25 && (
              <Text style={styles.tipsText}>
                • ควรลดน้ำหนักด้วยการออกกำลังกาย{'\n'}
                • ลดอาหารที่มีแคลอรี่สูง{'\n'}
                • ปรึกษาแพทย์เพื่อวางแผนลดน้ำหนัก
              </Text>
            )}
          </View>

          <TouchableOpacity style={styles.resetButton} onPress={resetCalculator}>
            <Text style={styles.resetButtonText}>คำนวณใหม่</Text>
          </TouchableOpacity>
        </View>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f6fa',
  },
  header: {
    backgroundColor: '#2c3e50',
    paddingTop: 60,
    paddingBottom: 30,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    color: '#bdc3c7',
  },
  unitContainer: {
    flexDirection: 'row',
    margin: 20,
    backgroundColor: '#ecf0f1',
    borderRadius: 25,
    padding: 5,
  },
  unitButton: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 20,
  },
  unitButtonActive: {
    backgroundColor: '#3498db',
  },
  unitText: {
    fontSize: 14,
    color: '#7f8c8d',
    fontWeight: '500',
  },
  unitTextActive: {
    color: 'white',
    fontWeight: 'bold',
  },
  inputContainer: {
    paddingHorizontal: 20,
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 8,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  input: {
    flex: 1,
    height: 50,
    paddingHorizontal: 15,
    fontSize: 16,
    color: '#2c3e50',
  },
  unitLabel: {
    paddingHorizontal: 15,
    fontSize: 14,
    color: '#7f8c8d',
    fontWeight: '500',
  },
  hintText: {
    fontSize: 12,
    color: '#95a5a6',
    marginTop: 5,
    marginLeft: 5,
    fontStyle: 'italic',
  },
  calculateButton: {
    backgroundColor: '#3498db',
    marginHorizontal: 20,
    marginVertical: 20,
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#3498db',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 5,
  },
  calculateButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  resultContainer: {
    margin: 20,
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  resultTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2c3e50',
    textAlign: 'center',
    marginBottom: 20,
  },
  bmiValueContainer: {
    alignItems: 'center',
    padding: 25,
    borderRadius: 15,
    marginBottom: 20,
  },
  bmiValue: {
    fontSize: 48,
    fontWeight: 'bold',
    color: 'white',
  },
  bmiLabel: {
    fontSize: 16,
    color: 'white',
    marginTop: 5,
  },
  bmiCategory: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
    marginTop: 5,
  },
  categoriesContainer: {
    marginBottom: 20,
  },
  categoriesTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 15,
  },
  categoryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  categoryColor: {
    width: 20,
    height: 20,
    borderRadius: 10,
    marginRight: 15,
  },
  categoryText: {
    fontSize: 14,
    color: '#34495e',
  },
  recommendationContainer: {
    backgroundColor: '#ecf0f1',
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
  },
  recommendationTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 5,
  },
  recommendationText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#27ae60',
  },
  tipsContainer: {
    backgroundColor: '#e8f5e8',
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
  },
  tipsTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#27ae60',
    marginBottom: 10,
  },
  tipsText: {
    fontSize: 14,
    color: '#2c3e50',
    lineHeight: 20,
  },
  resetButton: {
    backgroundColor: '#95a5a6',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  resetButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default BMICalculatorApp;