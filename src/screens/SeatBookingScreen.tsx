import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ImageBackground,
  TouchableOpacity,
  FlatList,
  ToastAndroid,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRoute } from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { RadioButton } from 'react-native-paper';
import EncryptedStorage from 'react-native-encrypted-storage';
import { BORDERRADIUS, COLORS, FONTSIZE, SPACING } from '../theme/theme';

const timeArray = ['10:30', '12:30', '14:30', '19:30', '21:00'];

const generateSearDate = () => {
  const date = new Date();
  const weekDay = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const weekDays = [];
  for (let i = 0; i < 7; i++) {
    weekDays.push({
      date: new Date(date.getTime() + i * 24 * 60 * 60 * 1000).getDate(),
      day: weekDay[new Date(date.getTime() + i * 24 * 60 * 60 * 1000).getDay()],
    });
  }
  return weekDays;
};

const generateSeats = () => {
  let numRow = 8;
  let numColumn = 3;
  let rowArray = [];
  let start = 1;
  let reachNine = false;

  for (let i = 0; i < numRow; i++) {
    let columnArray = [];
    for (let j = 0; j < numColumn; j++) {
      columnArray.push({
        number: start,
        taken: Boolean(Math.round(Math.random())),
        selected: false,
      });
      start++;
    }
    if (i === 3) numColumn += 2;
    if (numColumn < 9 && !reachNine) numColumn += 2;
    else {
      reachNine = true;
      numColumn -= 2;
    }
    rowArray.push(columnArray);
  }
  return rowArray;
};

const SeatBookingScreen = () => {
  const [dateArray] = useState(generateSearDate());
  const [selectedDate, setSelectedDate] = useState<number>(0);
  const [price, setPrice] = useState<number>(0);
  const [twoDSeatArray, setTwoDSeatArray] = useState<any[][]>(generateSeats());
  const [selectedTime, setSelectedTime] = useState(timeArray[0]);
  const [selectedSeatStatus, setSelectedSeatStatus] = useState('available');
  const [selectedSeatArray, setSelectedSeatArray] = useState<number[]>([]);

  const route = useRoute();

  const selectSeat = (rowIndex: number, colIndex: number, num: number) => {
    const temp = [...twoDSeatArray];
    const array = [...selectedSeatArray];

    if (!temp[rowIndex][colIndex].taken) {
      temp[rowIndex][colIndex].selected = !temp[rowIndex][colIndex].selected;
      if (!array.includes(num)) array.push(num);
      else array.splice(array.indexOf(num), 1);

      setSelectedSeatArray(array);
      setTwoDSeatArray(temp);
      setPrice(array.length * 200); 
    }
  };

  const buyTicket = async () => {
    try {
      if (
        selectedSeatArray.length === 0 ||
        !selectedTime ||
        !dateArray[selectedDate]
      ) {
        ToastAndroid.show(
          'Please select Seats, Date and Time',
          ToastAndroid.SHORT,
        );
        return;
      }

      const ticketData = {
        seatArray: selectedSeatArray,
        time: selectedTime,
        date: dateArray[selectedDate],
        ticketImage: route.params?.posterImage ?? '',
      };

      await EncryptedStorage.setItem('ticket', JSON.stringify(ticketData));

      ToastAndroid.show('Ticket booked successfully!', ToastAndroid.SHORT);

      // Reset selections
      setSelectedSeatArray([]);
      setPrice(0);
      setSelectedTime(timeArray[0]);
      setTwoDSeatArray(generateSeats());
    } catch (err) {
      console.error(err);
      ToastAndroid.show('Something went wrong!', ToastAndroid.SHORT);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Movie Poster */}
        <View style={styles.imageWrapper}>
          <ImageBackground
            source={{ uri: route.params?.bgImage ?? '' }}
            style={styles.imageBg}
          >
            <LinearGradient
              colors={['transparent', COLORS.Black]}
              style={styles.imageGradient}
            />
          </ImageBackground>
          <Text style={styles.screenText}>Screen this side</Text>
        </View>

        {/* Seats */}
        <View style={styles.seatContainer}>
          <View style={styles.containerGap20}>
            {twoDSeatArray.map((row, rowIndex) => (
              <View key={rowIndex} style={styles.seatRow}>
                {row.map((seat, colIndex) => (
                  <TouchableOpacity
                    key={colIndex}
                    onPress={() => selectSeat(rowIndex, colIndex, seat.number)}
                  >
                    <Icon
                      name="seat"
                      size={24}
                      color={
                        seat.taken
                          ? COLORS.Grey
                          : seat.selected
                          ? COLORS.Orange
                          : COLORS.White
                      }
                    />
                  </TouchableOpacity>
                ))}
              </View>
            ))}
          </View>

          {/* Legend */}
          <View style={styles.seatRadioContainer}>
            <RadioButton.Group
              onValueChange={value => setSelectedSeatStatus(value)}
              value={selectedSeatStatus}
            >
              <View style={styles.seatRadioSubContainer}>
                <View style={styles.radioContainer}>
                  <RadioButton
                    value="available"
                    color={COLORS.Orange}
                    uncheckedColor={COLORS.Grey}
                  />
                  <Text style={styles.radioText}>Available</Text>
                </View>
                <View style={styles.radioContainer}>
                  <RadioButton
                    value="taken"
                    color={COLORS.Orange}
                    uncheckedColor={COLORS.Grey}
                  />
                  <Text style={styles.radioText}>Taken</Text>
                </View>
                <View style={styles.radioContainer}>
                  <RadioButton
                    value="selected"
                    color={COLORS.Orange}
                    uncheckedColor={COLORS.Grey}
                  />
                  <Text style={styles.radioText}>Selected</Text>
                </View>
              </View>
            </RadioButton.Group>
          </View>
        </View>

        {/* Date Selector */}
        <FlatList
          data={dateArray}
          keyExtractor={(item, index) => index.toString()}
          horizontal
          bounces={false}
          contentContainerStyle={{
            paddingHorizontal: SPACING.space_24,
            gap: SPACING.space_24,
          }}
          renderItem={({ item, index }) => (
            <TouchableOpacity onPress={() => setSelectedDate(index)}>
              <View
                style={[
                  styles.dateContainer,
                  index === selectedDate && { backgroundColor: COLORS.Orange },
                ]}
              >
                <Text style={styles.dateText}>{item.date}</Text>
                <Text style={styles.dayText}>{item.day}</Text>
              </View>
            </TouchableOpacity>
          )}
        />

        {/* Time Selector */}
        <FlatList
          data={timeArray}
          keyExtractor={(item, index) => index.toString()}
          horizontal
          bounces={false}
          contentContainerStyle={{
            paddingHorizontal: SPACING.space_24,
            gap: SPACING.space_24,
          }}
          renderItem={({ item }) => (
            <TouchableOpacity onPress={() => setSelectedTime(item)}>
              <View
                style={[
                  styles.timeContainer,
                  selectedTime === item && { backgroundColor: COLORS.Orange },
                ]}
              >
                <Text style={styles.timeText}>{item}</Text>
              </View>
            </TouchableOpacity>
          )}
        />

        {/* Price and Buy Button */}
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginVertical: SPACING.space_24,
            marginHorizontal: SPACING.space_24,
          }}
        >
          <Text style={styles.priceText}>Total: NR {price}</Text>
          <TouchableOpacity style={styles.buyButton} onPress={buyTicket}>
            <Text style={styles.buyButtonText}>Buy Ticket</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.Black },
  imageWrapper: { position: 'relative' },
  imageBg: { width: '100%', aspectRatio: 3072 / 1727 },
  imageGradient: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 100,
  },
  screenText: {
    textAlign: 'center',
    fontSize: FONTSIZE.size_10,
    color: COLORS.WhiteRGBA15,
    position: 'absolute',
    alignSelf: 'center',
    marginTop: -30,
  },
  seatContainer: { marginTop: SPACING.space_20 },
  containerGap20: { gap: SPACING.space_20 },
  seatRow: {
    flexDirection: 'row',
    gap: SPACING.space_20,
    justifyContent: 'center',
  },
  seatRadioContainer: { marginTop: SPACING.space_20 },
  seatRadioSubContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  radioContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 8,
  },
  radioText: { color: COLORS.White, fontSize: FONTSIZE.size_14 },
  dateContainer: {
    marginTop: SPACING.space_20,
    width: SPACING.space_10 * 7,
    height: SPACING.space_10 * 10,
    borderRadius: SPACING.space_10 * 20,
    backgroundColor: COLORS.DarkGrey,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dateText: { fontSize: FONTSIZE.size_24, color: COLORS.White },
  dayText: { fontSize: FONTSIZE.size_12, color: COLORS.White },
  timeContainer: {
    marginTop: SPACING.space_12,
    paddingVertical: SPACING.space_10,
    borderWidth: 1,
    borderColor: COLORS.WhiteRGBA50,
    paddingHorizontal: SPACING.space_20,
    backgroundColor: COLORS.DarkGrey,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: BORDERRADIUS.radius_20,
  },
  timeText: { fontSize: FONTSIZE.size_14, color: COLORS.White },
  priceText: {
    color: COLORS.White,
    fontSize: FONTSIZE.size_16,
    fontWeight: 'bold',
  },
  buyButton: {
    backgroundColor: COLORS.Orange,
    paddingVertical: SPACING.space_12,
    paddingHorizontal: SPACING.space_24,
    borderRadius: BORDERRADIUS.radius_20,
  },
  buyButtonText: {
    color: COLORS.White,
    fontSize: FONTSIZE.size_16,
    fontWeight: 'bold',
  },
});

export default SeatBookingScreen;
