import {
  View,
  StyleSheet,
  Dimensions,
  FlatList,
  ActivityIndicator,
  Text,
} from 'react-native';
import { useEffect, useState } from 'react';
import { COLORS, SPACING } from '../theme/theme';
import { baseImagePath, searMovies, nowPlayingMovies } from '../store/api';
import { useNavigation } from '@react-navigation/native';
import SubMovieCard from '../components/SubMovieCard';
import InputHeader from '../components/InputHeader';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

const SearchScreen = () => {
  const navigation: any = useNavigation();
  const [nowPlayingList, setNowPlayingList] = useState<any[]>([]);
  const [searchList, setSearchList] = useState<any[]>([]);
  const [searchText, setSearchText] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);

  // Fetch Now Playing movies on mount
  useEffect(() => {
    const fetchNowPlaying = async () => {
      setLoading(true);
      try {
        const response = await fetch(nowPlayingMovies); // it's a string URL
        const data = await response.json();
        setNowPlayingList(data.results || []);
      } catch (error) {
        console.log('Something went wrong fetching now playing', error);
      } finally {
        setLoading(false);
      }
    };
    fetchNowPlaying();
  }, []);

  // Debounced search
  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchText.trim()) {
        const fetchSearch = async () => {
          setLoading(true);
          try {
            const response = await fetch(searMovies(searchText));
            const data = await response.json();
            setSearchList(data.results || []);
          } catch (error) {
            console.log('Something went wrong in search', error);
          } finally {
            setLoading(false);
          }
        };
        fetchSearch();
      } else {
        setSearchList([]);
      }
    }, 1000);

    return () => clearTimeout(timer);
  }, [searchText]);

  const numColumns = 2;
  const cardWidth = width / 2 - SPACING.space_12 * 2;

  const moviesToDisplay = searchText.trim() ? searchList : nowPlayingList;

  return (
    <SafeAreaView style={styles.container}>
      <View>
        <FlatList
          contentContainerStyle={styles.containerGap36}
          showsHorizontalScrollIndicator={false}
          ListHeaderComponent={
            <View>
              <InputHeader searchFunction={setSearchText} />
              {loading && (
                <ActivityIndicator
                  size="large"
                  color={COLORS.Orange}
                  style={{ marginVertical: SPACING.space_12 }}
                />
              )}
            </View>
          }
          numColumns={numColumns}
          data={moviesToDisplay}
          keyExtractor={item => item.id.toString()}
          renderItem={({ item, index }) => (
            <SubMovieCard
              title={item.original_title}
              imagePath={baseImagePath('w342', item.poster_path)}
              shouldMarginatedAtEnd={false}
              cardFunction={() =>
                navigation.push('MovieDetails', { movieId: item.id })
              }
              shouldMarginatedAround={true}
              cardWidth={cardWidth}
              isFirst={index === 0}
              isLast={index === moviesToDisplay.length - 1}
            />
          )}
          ListEmptyComponent={
            !loading && searchText.trim() ? (
              <View style={{ alignItems: 'center', marginTop: 50 }}>
                <Text style={{ color: COLORS.White }}>No movies found</Text>
              </View>
            ) : null
          }
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.Black,
  },
  containerGap36: {
    gap: SPACING.space_36,
  },
});

export default SearchScreen;
