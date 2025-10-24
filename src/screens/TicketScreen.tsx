import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  StatusBar,
  Image,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import EncryptedStorage from 'react-native-encrypted-storage';
import {
  BORDERRADIUS,
  COLORS,
  FONTFAMILY,
  FONTSIZE,
  SPACING,
} from '../theme/theme';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const TicketScreen = () => {
  const [ticketData, setTicketData] = useState<any>(null);
  const navigation = useNavigation();

  const ticketFunction = async () => {
    try {
      const ticket = await EncryptedStorage.getItem('ticket');
      if (ticket) {
        const parsedTicket = JSON.parse(ticket);
        setTicketData(parsedTicket);
        console.log('TicketData:', parsedTicket);
      }
    } catch (error) {
      console.error('Something went wrong', error);
    }
  };

  useEffect(() => {
    ticketFunction();
  }, []);

  if (!ticketData) {
    return (
      <View
        style={[
          styles.container,
          { justifyContent: 'center', alignItems: 'center' },
        ]}
      >
        <Text style={{ color: COLORS.White, fontSize: FONTSIZE.size_18 }}>
          No ticket booked yet 🎟️
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <View style={styles.appHeaderContainer}>
        <Text style={styles.headerText}>My Tickets</Text>
      </View>

      <View style={styles.ticketContainer}>
        {/* TICKET IMAGE */}
        <ImageBackground
          source={{
            uri:
              ticketData?.ticketImage || 'https://via.placeholder.com/300x600',
          }}
          style={styles.ticketBGImage}
        >
          <LinearGradient
            colors={[COLORS.OrangeRGB10, COLORS.Orange]}
            style={styles.linearGradient}
          >
            <View
              style={[
                styles.blackCircle,
                {
                  position: 'absolute',
                  bottom: -40,
                  left: -40,
                  overflow: 'visible',
                },
              ]}
            />
            <View
              style={[
                styles.blackCircle,
                {
                  position: 'absolute',
                  bottom: -40,
                  right: -40,
                  overflow: 'visible',
                },
              ]}
            />
          </LinearGradient>
        </ImageBackground>

        <View style={styles.dottedLine}>
          {Array.from({ length: 20 }).map((_, index) => (
            <View key={index} style={styles.dot} />
          ))}
        </View>

        {/* TICKET FOOTER */}
        <View style={styles.ticketFooter}>
          <View
            style={[
              styles.blackCircle,
              {
                position: 'absolute',
                top: -40,
                left: -40,
                overflow: 'visible',
              },
            ]}
          />
          <View
            style={[
              styles.blackCircle,
              {
                position: 'absolute',
                top: -40,
                right: -40,
                overflow: 'visible',
              },
            ]}
          />

          {/* DATE & TIME */}
          <View style={styles.ticketDateContainer}>
            <View style={styles.subtitleContainer}>
              <Text style={styles.dateTitle}>
                {ticketData?.date?.date || 'N/A'}
              </Text>
              <Text style={styles.subtitle}>
                {ticketData?.date?.day || 'N/A'}
              </Text>
            </View>
            <View style={styles.subtitleContainer}>
              <Icon name="clock" style={styles.clockIcon} />
              <Text style={styles.subtitle}>{ticketData?.time || 'N/A'}</Text>
            </View>
          </View>

          {/* SEAT DETAILS */}
          <View style={styles.ticketSeatContainer}>
            <View style={styles.subtitleContainer}>
              <Text style={styles.subheading}>Hall</Text>
              <Text style={styles.subtitle}>02</Text>
            </View>
            <View style={styles.subtitleContainer}>
              <Text style={styles.subheading}>Row</Text>
              <Text style={styles.subtitle}>04</Text>
            </View>
            <View style={styles.subtitleContainer}>
              <Text style={styles.subheading}>Seats</Text>
              <Text style={styles.subtitle}>
                {ticketData?.seatArray
                  ?.slice(0, 3)
                  .map(
                    (item: any, index: number, arr: any) =>
                      item + (index === arr.length - 1 ? '' : ','),
                  ) || 'N/A'}
              </Text>
            </View>
          </View>

          {/* BARCODE */}
          <Image
            source={require('../assets/images/barcode.png')}
            style={styles.barcodeImage}
            onError={e => console.log('Barcode image failed to load', e)}
          />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    display: 'flex',
    flex: 1,
    backgroundColor: COLORS.Black,
  },
  appHeaderContainer: {
    marginHorizontal: SPACING.space_36,
    marginTop: SPACING.space_20 * 2,
  },
  headerText: {
    color: COLORS.White,
    fontFamily: FONTFAMILY.poppins_medium,
    fontSize: FONTSIZE.size_24,
    textAlign: 'center',
    fontWeight: "bold"
  },
  ticketContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  ticketBGImage: {
    alignSelf: 'center',
    width: 300,
    aspectRatio: 200 / 300,
    borderTopLeftRadius: BORDERRADIUS.radius_25,
    borderTopRightRadius: BORDERRADIUS.radius_25,
    overflow: 'hidden',
    justifyContent: 'flex-end',
  },
  linearGradient: {
    height: '70%',
    overflow: 'visible',
  },
  dottedLine: {
    width: 300,
    alignSelf: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: COLORS.Orange,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.Black,
  },
  ticketFooter: {
    backgroundColor: COLORS.Orange,
    width: 300,
    alignItems: 'center',
    paddingBottom: SPACING.space_36,
    alignSelf: 'center',
    borderBottomLeftRadius: BORDERRADIUS.radius_25,
    borderBottomRightRadius: BORDERRADIUS.radius_25,
    overflow: 'visible',
  },
  ticketDateContainer: {
    flexDirection: 'row',
    gap: SPACING.space_36,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: SPACING.space_10,
  },
  ticketSeatContainer: {
    flexDirection: 'row',
    gap: SPACING.space_36,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: SPACING.space_10,
  },
  dateTitle: {
    fontFamily: FONTFAMILY.poppins_medium,
    fontSize: FONTSIZE.size_24,
    color: COLORS.White,
  },
  subtitle: {
    fontFamily: FONTFAMILY.poppins_regular,
    fontSize: FONTSIZE.size_14,
    color: COLORS.White,
  },
  subheading: {
    fontFamily: FONTFAMILY.poppins_medium,
    fontSize: FONTSIZE.size_18,
    color: COLORS.White,
  },
  subtitleContainer: {
    alignItems: 'center',
  },
  clockIcon: {
    fontSize: FONTSIZE.size_24,
    color: COLORS.White,
    paddingBottom: SPACING.space_10,
  },
  barcodeImage: {
    height: 50,
    aspectRatio: 158 / 52,
  },
  blackCircle: {
    height: 80,
    width: 80,
    borderRadius: 80,
    backgroundColor: COLORS.Black,
  },
});

export default TicketScreen;
