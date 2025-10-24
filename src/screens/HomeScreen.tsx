import React, { useEffect, useState } from 'react';
import {
  View,
  ActivityIndicator,
  StyleSheet,
  FlatList,
  Dimensions,
  ScrollView,
  Text,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { COLORS, SPACING } from '../theme/theme';
import { SafeAreaView } from 'react-native-safe-area-context';
import InputHeader from '../components/InputHeader';
import {
  baseImagePath,
  nowPlayingMovies,
  popularMovies,
  upComingMovies,
  searMovies,
} from '../store/api';
import CategoryHeader from '../components/CategoryHeader';
import SubMovieCard from '../components/SubMovieCard';
import MovieCard from '../components/MovieCard';

const HomeScreen = () => {
  const navigation: any = useNavigation();
  const { width } = Dimensions.get('window');

  const [nowPlayingMoviesList, setNowPlayingMoviesList] = useState<any>([]);
  const [upcomingMoviesList, setUpcomingMoviesList] = useState<any>([]);
  const [popularMoviesList, setPopularMoviesList] = useState<any>([]);
  const [searchText, setSearchText] = useState<string>('');
  const [searchList, setSearchList] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(false);

  // Fetch Now Playing, Popular, Upcoming
  useEffect(() => {
    const fetchNowPlaying = async () => {
      try {
        const res = await fetch(nowPlayingMovies);
        const data = await res.json();
        setNowPlayingMoviesList(data.results || []);
      } catch (err) {
        console.log(err);
      }
    };
    const fetchPopular = async () => {
      try {
        const res = await fetch(popularMovies);
        const data = await res.json();
        setPopularMoviesList(data.results || []);
      } catch (err) {
        console.log(err);
      }
    };
    const fetchUpcoming = async () => {
      try {
        const res = await fetch(upComingMovies);
        const data = await res.json();
        setUpcomingMoviesList(data.results || []);
      } catch (err) {
        console.log(err);
      }
    };
    fetchNowPlaying();
    fetchPopular();
    fetchUpcoming();
  }, []);

  // Debounced search
  useEffect(() => {
    if (!searchText.trim()) {
      setSearchList([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    const timer = setTimeout(async () => {
      try {
        const res = await fetch(searMovies(searchText));
        const data = await res.json();
        setSearchList(data.results || []);
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    }, 1000);

    return () => clearTimeout(timer);
  }, [searchText]);

  // Decide what to show
  const nowPlayingToShow =
    searchText.trim().length > 0 ? searchList : nowPlayingMoviesList;

  return (
    <SafeAreaView style={styles.safeContainer}>
      <ScrollView showsVerticalScrollIndicator={false}>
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

        <CategoryHeader title="Now Playing" />
        <FlatList
          contentContainerStyle={styles.containerGap36}
          showsHorizontalScrollIndicator={false}
          horizontal
          data={nowPlayingToShow}
          keyExtractor={item => item.id.toString()}
          renderItem={({ item, index }) => (
            <MovieCard
              title={item.original_title}
              imagePath={baseImagePath('w780', item.poster_path)}
              shouldMarginatedAtEnd={true}
              cardFunction={() =>
                navigation.push('MovieDetails', { movieId: item.id })
              }
              shouldMarginatedAround={true}
              cardWidth={width * 0.7}
              isFirst={index === 0}
              isLast={index === nowPlayingToShow.length - 1}
              genre={item.genre_ids?.slice(0, 3)}
              vote_average={item.vote_average}
              vote_count={item.vote_count}
            />
          )}
        />

        {!searchText.trim() && (
          <>
            <CategoryHeader title="Popular" />
            <FlatList
              contentContainerStyle={styles.containerGap36}
              showsHorizontalScrollIndicator={false}
              horizontal
              data={popularMoviesList}
              keyExtractor={item => item.id.toString()}
              renderItem={({ item, index }) => (
                <SubMovieCard
                  title={item.original_title}
                  imagePath={baseImagePath('w342', item.poster_path)}
                  shouldMarginatedAtEnd={true}
                  cardFunction={() =>
                    navigation.push('MovieDetails', { movieId: item.id })
                  }
                  shouldMarginatedAround={true}
                  cardWidth={width / 3}
                  isFirst={index === 0}
                  isLast={index === popularMoviesList.length - 1}
                />
              )}
            />

            <CategoryHeader title="Upcoming" />
            <FlatList
              contentContainerStyle={styles.containerGap36}
              showsHorizontalScrollIndicator={false}
              horizontal
              data={upcomingMoviesList}
              keyExtractor={item => item.id.toString()}
              renderItem={({ item, index }) => (
                <SubMovieCard
                  title={item.original_title}
                  imagePath={baseImagePath('w342', item.poster_path)}
                  shouldMarginatedAtEnd={true}
                  cardFunction={() =>
                    navigation.push('MovieDetails', { movieId: item.id })
                  }
                  shouldMarginatedAround={true}
                  cardWidth={width / 3}
                  isFirst={index === 0}
                  isLast={index === upcomingMoviesList.length - 1}
                />
              )}
            />
          </>
        )}

        {!loading && searchText.trim() && searchList.length === 0 && (
          <View style={{ alignItems: 'center', marginTop: 50 }}>
            <Text style={{ color: COLORS.White }}>No movies found</Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeContainer: {
    flex: 1,
    backgroundColor: COLORS.Black,
  },
  containerGap36: {
    gap: SPACING.space_10,
  },
});

export default HomeScreen;
