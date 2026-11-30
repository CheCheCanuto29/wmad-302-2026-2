import React, { useCallback, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Image,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useFocusEffect, useLocalSearchParams, useRouter } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { productApi } from '@/services/productApi';
import { Product } from '@/types/product';
import { Button } from 'react-native-paper';
import { useCart } from '@/context/CartContext';
import { favoritesStorage } from '@/utils/storage';

export default function ProductDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { addItem, isHydrated } = useCart();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isFavorite, setIsFavorite] = useState(false);

  useFocusEffect(
    useCallback(() => {
      let active = true;
      favoritesStorage.getIds().then((ids) => {
        if (active && product) setIsFavorite(ids.includes(product.id));
      });
      return () => {
        active = false;
      };
    }, [product])
  );

  useEffect(() => {
    const productId = Number(id);
    if (!Number.isFinite(productId)) {
      setLoading(false);
      return;
    }

    productApi
      .getProductById(productId)
      .then(setProduct)
      .catch((fetchError: unknown) => {
        setError(fetchError instanceof Error ? fetchError.message : 'Failed to load product');
      })
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <ActivityIndicator size="large" color="#1A73E8" />
      </View>
    );
  }

  if (!product) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 }}>
        <Text style={{ textAlign: 'center', marginBottom: 16 }}>
          {error ?? 'Product not found.'}
        </Text>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={{ color: '#1A73E8' }}>Go back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const discountedPrice = product.price * (1 - product.discountPercentage / 100);
  const toggleFavorite = async () => {
    try {
      const added = await favoritesStorage.toggleId(product.id);
      setIsFavorite(added);
      Alert.alert(added ? 'Added to wishlist' : 'Removed from wishlist');
    } catch (favoriteError: unknown) {
      Alert.alert(
        'Wishlist update failed',
        favoriteError instanceof Error ? favoriteError.message : 'Please try again.'
      );
    }
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
      <View style={{ padding: 16, paddingTop: 48 }}>
        <TouchableOpacity onPress={() => router.back()} style={{ width: 40, marginBottom: 8 }}>
          <MaterialCommunityIcons name="arrow-left" size={28} color="#1A73E8" />
        </TouchableOpacity>
        <Image
          source={{ uri: product.thumbnail }}
          style={{ width: '100%', height: 280, backgroundColor: '#F5F5F5' }}
          resizeMode="contain"
        />
        <Text style={{ color: '#1A73E8', marginTop: 16 }}>{product.category}</Text>
        <Text style={{ fontSize: 24, fontWeight: '700', marginTop: 4 }}>{product.title}</Text>
        <Button
          mode="text"
          icon={isFavorite ? 'heart' : 'heart-outline'}
          onPress={() => void toggleFavorite()}
          textColor={isFavorite ? '#B3261E' : '#1A73E8'}
          style={{ alignSelf: 'flex-start', marginTop: 4 }}
        >
          {isFavorite ? 'Remove from Wishlist' : 'Add to Wishlist'}
        </Button>
        <Text style={{ fontSize: 22, fontWeight: '700', marginTop: 12 }}>
          ${discountedPrice.toFixed(2)}
        </Text>
        <Text style={{ lineHeight: 22, marginTop: 16 }}>{product.description}</Text>
        <View style={{ marginTop: 28, borderTopWidth: 1, borderTopColor: '#E8EAED', paddingTop: 20 }}>
          <Text style={{ fontSize: 20, fontWeight: '700', color: '#202124' }}>
            Customer Reviews ({product.reviews.length})
          </Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 8, marginBottom: 16 }}>
            <MaterialCommunityIcons name="star" size={20} color="#F4B400" />
            <Text style={{ fontSize: 16, fontWeight: '700', marginLeft: 4 }}>
              {product.rating.toFixed(1)}
            </Text>
            <Text style={{ color: '#5F6368', marginLeft: 6 }}>product rating</Text>
          </View>
          {product.reviews.length > 0 ? product.reviews.map((review, index) => (
            <View
              key={`${review.reviewerName}-${review.date}-${index}`}
              style={{
                paddingVertical: 14,
                borderTopWidth: 1,
                borderTopColor: '#F1F3F4',
              }}
            >
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                <Text style={{ fontWeight: '600', color: '#202124' }}>{review.reviewerName}</Text>
                <Text style={{ color: '#5F6368', fontSize: 12 }}>
                  {new Date(review.date).toLocaleDateString()}
                </Text>
              </View>
              <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 4 }}>
                {Array.from({ length: 5 }, (_, starIndex) => (
                  <MaterialCommunityIcons
                    key={starIndex}
                    name={starIndex < review.rating ? 'star' : 'star-outline'}
                    size={16}
                    color="#F4B400"
                  />
                ))}
                <Text style={{ color: '#5F6368', fontSize: 12, marginLeft: 6 }}>
                  {review.rating}/5
                </Text>
              </View>
              <Text style={{ color: '#3C4043', lineHeight: 20, marginTop: 8 }}>
                {review.comment}
              </Text>
            </View>
          )) : (
            <Text style={{ color: '#5F6368', paddingVertical: 16 }}>
              No reviews yet for this product.
            </Text>
          )}
        </View>
        <Button
          mode="contained"
          disabled={!isHydrated || product.stock < 1}
          style={{ marginTop: 24, marginBottom: 32 }}
          onPress={() => {
            addItem(product);
            Alert.alert('Added to cart', `${product.title} was added to your cart.`);
          }}
        >
          Add to Cart
        </Button>
      </View>
    </ScrollView>
  );
}
